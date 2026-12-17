import { randomInt } from "node:crypto";
import { eq, isNull, sql } from "drizzle-orm";
import { db, leadsTable } from "@workspace/db";
import { logger } from "./logger";

/** Sem 0/O/1/I/L para o código ser fácil de ler e digitar. */
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const CODE_LENGTH = 7;
export const REFERRALS_PER_MONTH = 3;
export const MAX_MONTHS = 3;

export function newCode() {
  let c = "";
  for (let i = 0; i < CODE_LENGTH; i++) c += ALPHABET[randomInt(ALPHABET.length)];
  return c;
}

export function normalizeCode(raw: unknown) {
  if (typeof raw !== "string") return null;
  const c = raw.trim().toUpperCase();
  return /^[A-Z0-9]{4,20}$/.test(c) ? c : null;
}

export function progressFor(validReferrals: number) {
  const monthsEarned = Math.min(MAX_MONTHS, Math.floor(validReferrals / REFERRALS_PER_MONTH));
  const remainingForNext =
    monthsEarned >= MAX_MONTHS ? 0 : REFERRALS_PER_MONTH - (validReferrals % REFERRALS_PER_MONTH);
  return { validReferrals, monthsEarned, remainingForNext };
}

export async function countValidReferrals(code: string) {
  const [row] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(leadsTable)
    .where(eq(leadsTable.referredBy, code));
  return row?.n ?? 0;
}

/** Dá um código a quem ainda não tem (leads antigos). Repete se houver colisão. */
export async function assignCode(leadId: number) {
  for (let i = 0; i < 8; i++) {
    const code = newCode();
    try {
      const [row] = await db
        .update(leadsTable)
        .set({ referralCode: code })
        .where(eq(leadsTable.id, leadId))
        .returning({ code: leadsTable.referralCode });
      if (row?.code) return row.code;
    } catch {
      /* colisão do código único: tenta outro */
    }
  }
  throw new Error("Não foi possível gerar o código de indicação.");
}

export async function backfillReferralCodes() {
  const rows = await db.select({ id: leadsTable.id }).from(leadsTable).where(isNull(leadsTable.referralCode));
  for (const r of rows) await assignCode(r.id);
  if (rows.length) logger.info({ count: rows.length }, "Códigos de indicação criados para leads antigos");
}
