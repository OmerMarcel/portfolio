import { RATE_LIMIT_MAX, RATE_LIMIT_STORAGE_KEY, RATE_LIMIT_WINDOW_MS } from "./constants";

function readTimestamps(): number[] {
  try {
    const raw = localStorage.getItem(RATE_LIMIT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is number => typeof x === "number" && Number.isFinite(x));
  } catch {
    return [];
  }
}

function writeTimestamps(ts: number[]): void {
  try {
    localStorage.setItem(RATE_LIMIT_STORAGE_KEY, JSON.stringify(ts));
  } catch {
    /* quota / mode privé : on n’empêche pas l’envoi */
  }
}

/**
 * Limite le débit des envois depuis ce navigateur (anti-abus EmailJS).
 * Ce n’est pas un substitut à une limite côté serveur, mais réduit le spam opportuniste.
 */
export function checkContactRateLimit(): { ok: true } | { ok: false; retryAfterMs: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = readTimestamps().filter((t) => t > windowStart);

  if (recent.length >= RATE_LIMIT_MAX) {
    const oldestInWindow = Math.min(...recent);
    const retryAfterMs = oldestInWindow + RATE_LIMIT_WINDOW_MS - now;
    return { ok: false, retryAfterMs: Math.max(retryAfterMs, 1000) };
  }

  return { ok: true };
}

/** Réserve un créneau (avant l’appel réseau). En cas d’échec d’envoi, appeler `releaseLastContactAttempt`. */
export function recordContactAttempt(): void {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = readTimestamps().filter((t) => t > windowStart);
  recent.push(now);
  writeTimestamps(recent);
}

/** Annule la dernière réservation (ex. après échec EmailJS / réseau). */
export function releaseLastContactAttempt(): void {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = readTimestamps().filter((t) => t > windowStart);
  if (!recent.length) return;
  recent.sort((a, b) => b - a);
  recent.shift();
  writeTimestamps(recent);
}
