import { Router, type IRouter } from "express";
import { desc, eq, gte, sql } from "drizzle-orm";
import { db, leadsTable } from "@workspace/db";
import { CreateLeadBody } from "@workspace/api-zod";
import { requireAdmin } from "../middlewares/require-admin";
import { assignCode, countValidReferrals, newCode, normalizeCode, progressFor } from "../lib/referral";

const router: IRouter = Router();

function serializeLead(row: typeof leadsTable.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    whatsapp: row.whatsapp ?? null,
    relationshipStage: row.relationshipStage ?? null,
    willingToPay: row.willingToPay,
    source: row.source ?? null,
    referralCode: row.referralCode ?? null,
    referredBy: row.referredBy ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}

router.get("/leads", requireAdmin, async (req, res) => {
  try {
    const rows = await db
      .select()
      .from(leadsTable)
      .orderBy(desc(leadsTable.createdAt))
      .limit(500);

    res.json(rows.map(serializeLead));
  } catch (err) {
    req.log.error({ err }, "Failed to list leads");
    res.status(500).json({ error: "Erro ao carregar leads." });
  }
});

router.get("/leads/stats", requireAdmin, async (req, res) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const [totalsRow] = await db
      .select({
        totalLeads: sql<number>`count(*)::int`,
        willingToPayCount: sql<number>`count(*) filter (where ${leadsTable.willingToPay} = true)::int`,
      })
      .from(leadsTable);

    const [recentRow] = await db
      .select({
        last7DaysCount: sql<number>`count(*)::int`,
      })
      .from(leadsTable)
      .where(gte(leadsTable.createdAt, sevenDaysAgo));

    const stageRows = await db
      .select({
        stage: sql<string>`coalesce(${leadsTable.relationshipStage}, 'Não informado')`,
        count: sql<number>`count(*)::int`,
      })
      .from(leadsTable)
      .groupBy(sql`coalesce(${leadsTable.relationshipStage}, 'Não informado')`)
      .orderBy(desc(sql`count(*)::int`));

    const totalLeads = totalsRow?.totalLeads ?? 0;
    const willingToPayCount = totalsRow?.willingToPayCount ?? 0;
    const willingToPayRate =
      totalLeads > 0 ? Math.round((willingToPayCount / totalLeads) * 1000) / 10 : 0;

    const [refRow] = await db
      .select({ n: sql<number>`count(*)::int` })
      .from(leadsTable)
      .where(sql`${leadsTable.referredBy} is not null`);

    res.json({
      totalReferrals: refRow?.n ?? 0,
      totalLeads,
      willingToPayCount,
      willingToPayRate,
      last7DaysCount: recentRow?.last7DaysCount ?? 0,
      byStage: stageRows,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to compute lead stats");
    res.status(500).json({ error: "Erro ao calcular métricas de demanda." });
  }
});

router.post("/leads", async (req, res) => {
  const parsed = CreateLeadBody.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    res.status(400).json({
      error: firstIssue?.message || "Verifique os dados informados.",
    });
    return;
  }

  const normalizedEmail = parsed.data.email.trim().toLowerCase();
  const trimmedName = parsed.data.name.trim();
  const trimmedWhatsapp = parsed.data.whatsapp?.trim() || null;
  const trimmedStage = parsed.data.relationshipStage?.trim() || null;
  const trimmedSource = parsed.data.source?.trim() || "landing";
  const willingToPay = parsed.data.willingToPay ?? true;

  try {
    const [existing] = await db
      .select()
      .from(leadsTable)
      .where(eq(leadsTable.email, normalizedEmail))
      .limit(1);

    if (existing) {
      const code = existing.referralCode ?? (await assignCode(existing.id));
      existing.referralCode = code;
      const [posRow] = await db
        .select({ position: sql<number>`count(*)::int` })
        .from(leadsTable)
        .where(sql`${leadsTable.id} <= ${existing.id}`);

      res.status(201).json({
        lead: serializeLead(existing),
        alreadyRegistered: true,
        position: posRow?.position ?? 1,
        referralCode: code,
        trialDays: existing.referredBy ? 14 : 7,
      });
      return;
    }

    // Indicação só vale para cadastro novo e para um código que existe.
    // Quem já está na lista não pode ser "indicado" depois, e ninguém indica a si mesmo
    // (o e-mail do indicador não pode ser o mesmo do novo cadastro).
    let referredBy: string | null = null;
    const refCode = normalizeCode(parsed.data.referralCode);
    if (refCode) {
      const [referrer] = await db
        .select({ code: leadsTable.referralCode, email: leadsTable.email })
        .from(leadsTable)
        .where(eq(leadsTable.referralCode, refCode))
        .limit(1);
      if (referrer?.code && referrer.email !== normalizedEmail) referredBy = referrer.code;
    }

    let created: typeof leadsTable.$inferSelect | undefined;
    for (let attempt = 0; attempt < 8 && !created; attempt++) {
      try {
        [created] = await db
          .insert(leadsTable)
          .values({
            name: trimmedName,
            email: normalizedEmail,
            whatsapp: trimmedWhatsapp,
            relationshipStage: trimmedStage,
            willingToPay,
            source: trimmedSource,
            referralCode: newCode(),
            referredBy,
          })
          .returning();
      } catch (e) {
        const msg = String((e as { message?: string; cause?: { message?: string } })?.cause?.message ?? (e as Error).message);
        if (!msg.includes("referral_code")) throw e; // só repete se for colisão do código
      }
    }
    if (!created) throw new Error("Não foi possível gerar o código de indicação.");

    const [countRow] = await db
      .select({ total: sql<number>`count(*)::int` })
      .from(leadsTable);

    res.status(201).json({
      lead: serializeLead(created),
      alreadyRegistered: false,
      position: countRow?.total ?? 1,
      referralCode: created.referralCode,
      trialDays: referredBy ? 14 : 7,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create lead");
    res.status(500).json({ error: "Não foi possível salvar seu cadastro agora." });
  }
});

/** Público: só primeiro nome e contadores. Nunca e-mail, WhatsApp ou nomes dos indicados. */
router.get("/indicacao/:codigo", async (req, res) => {
  const code = normalizeCode(req.params.codigo);
  if (!code) {
    res.status(404).json({ error: "Indicação não encontrada." });
    return;
  }
  try {
    const [lead] = await db
      .select({ name: leadsTable.name })
      .from(leadsTable)
      .where(eq(leadsTable.referralCode, code))
      .limit(1);
    if (!lead) {
      res.status(404).json({ error: "Indicação não encontrada." });
      return;
    }
    const valid = await countValidReferrals(code);
    res.json({ firstName: lead.name.trim().split(/\s+/)[0] ?? "", ...progressFor(valid) });
  } catch (err) {
    req.log.error({ err }, "Failed to load referral");
    res.status(500).json({ error: "Não foi possível carregar a indicação." });
  }
});

export default router;
