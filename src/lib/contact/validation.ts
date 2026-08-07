import { CONTACT_LIMITS } from "./constants";

export type ContactPayload = {
  name: string;
  firstname: string;
  email: string;
  phone: string;
  message: string;
};

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

function stripControlChars(value: string, allowNewlines: boolean): string {
  if (allowNewlines) {
    return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "");
  }
  return value.replace(/[\x00-\x1F\x7F]/g, "");
}

function trimCollapse(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

/** Normalise les champs issus du formulaire (trim, caractères de contrôle). */
export function normalizeContactPayload(data: FormData): ContactPayload {
  const name = stripControlChars(String(data.get("name") ?? ""), false);
  const firstname = stripControlChars(String(data.get("firstname") ?? ""), false);
  const email = stripControlChars(String(data.get("email") ?? ""), false).trim();
  const phone = stripControlChars(String(data.get("phone") ?? ""), false);
  const message = stripControlChars(String(data.get("message") ?? ""), true);
  return {
    name: trimCollapse(name),
    firstname: trimCollapse(firstname),
    email: email.toLowerCase(),
    phone: phone.trim(),
    message: message.trim(),
  };
}

function isReasonableEmail(email: string): boolean {
  if (email.length < 5 || email.length > CONTACT_LIMITS.email) return false;
  if (email.includes("..") || email.startsWith(".") || email.endsWith(".")) {
    return false;
  }
  return EMAIL_RE.test(email);
}

/** Valide le contenu métier (longueurs, formats). Les champs HTML `required` restent un premier filet. */
export function validateContactPayload(
  p: ContactPayload,
): { ok: true } | { ok: false; errors: string[] } {
  const errors: string[] = [];

  if (p.firstname.length < 2) {
    errors.push("Le prénom doit contenir au moins 2 caractères.");
  }
  if (p.firstname.length > CONTACT_LIMITS.firstname) {
    errors.push("Le prénom est trop long.");
  }

  if (p.name.length < 2) {
    errors.push("Le nom doit contenir au moins 2 caractères.");
  }
  if (p.name.length > CONTACT_LIMITS.name) {
    errors.push("Le nom est trop long.");
  }

  if (!isReasonableEmail(p.email)) {
    errors.push("L’adresse courriel n’est pas valide.");
  }

  const digits = p.phone.replace(/\D/g, "");
  if (digits.length < 8) {
    errors.push("Le numéro de téléphone semble incomplet.");
  }
  if (digits.length > 15) {
    errors.push("Le numéro de téléphone est trop long.");
  }
  if (p.phone.length > CONTACT_LIMITS.phone) {
    errors.push("Le téléphone dépasse la longueur autorisée.");
  }

  if (p.message.length < 10) {
    errors.push("Le message doit contenir au moins 10 caractères.");
  }
  if (p.message.length > CONTACT_LIMITS.message) {
    errors.push("Le message est trop long.");
  }

  if (errors.length) return { ok: false, errors };
  return { ok: true };
}
