import { timingSafeEqual, createHash } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
const failures = new Map<string, { count: number; resetAt: number }>();

const digest = (value: string) => createHash("sha256").update(value).digest();

function clientKey(req: Request) {
  return req.ip ?? "unknown";
}

/**
 * Requires `Authorization: Bearer <ADMIN_PASSWORD>`. If ADMIN_PASSWORD is not
 * configured, every request is rejected (no data is ever served).
 */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const expected = process.env.ADMIN_PASSWORD;
  const key = clientKey(req);
  const now = Date.now();
  const entry = failures.get(key);
  if (entry && entry.resetAt > now && entry.count >= MAX_FAILURES) {
    res.status(429).json({ error: "Muitas tentativas. Tente de novo mais tarde." });
    return;
  }

  const header = req.get("authorization") ?? "";
  const provided = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (expected && provided && timingSafeEqual(digest(provided), digest(expected))) {
    failures.delete(key);
    next();
    return;
  }

  if (provided) {
    const current = entry && entry.resetAt > now ? entry : { count: 0, resetAt: now + WINDOW_MS };
    current.count += 1;
    failures.set(key, current);
  }
  res.status(401).json({ error: "Acesso não autorizado." });
}
