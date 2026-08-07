/** Limites de saisie (alignées sur l’usage courriel / abuse mitigation). */
export const CONTACT_LIMITS = {
  name: 80,
  firstname: 80,
  email: 254,
  phone: 32,
  message: 4000,
} as const;

/** Nombre maximal d’envois (après validation) par fenêtre glissante — navigateur. */
export const RATE_LIMIT_MAX = 4;

/** Fenêtre glissante (ms). Au-delà, les anciennes tentatives ne comptent plus. */
export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

export const RATE_LIMIT_STORAGE_KEY = "portfolio_contact_rl_v1";
