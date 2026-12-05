import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { icons } from "../../icons";
import { getContactSendDiagnostic, getContactSendUserMessage } from "./emailJsErrors";
import {
  checkContactRateLimit,
  recordContactAttempt,
  releaseLastContactAttempt,
} from "./rateLimit";
import { normalizeContactPayload, validateContactPayload } from "./validation";

const FALLBACK_EMAIL = "acsomer752@gmail.com";

export type ContactFormOptions = {
  serviceId: string;
  templateId: string;
  publicKey: string;
};

function restoreSubmitButton(btn: HTMLButtonElement): void {
  btn.disabled = false;
  btn.innerHTML = `${icons.mailSend("btn__icon")} <span>Envoyer</span>`;
}

function setSubmitLoading(btn: HTMLButtonElement | null): void {
  if (!btn) return;
  btn.disabled = true;
  btn.textContent = "Envoi en cours...";
}

function formatRetryMinutes(ms: number): string {
  const m = Math.ceil(ms / 60000);
  return m <= 1 ? "une minute" : `${m} minutes`;
}

function setFeedback(
  el: HTMLElement | null,
  variant: "hidden" | "error" | "success" | "info",
  message: string,
): void {
  if (!el) return;
  el.textContent = message;
  el.className = `form__feedback form__feedback--${variant}`;
  if (variant === "hidden") {
    el.setAttribute("aria-hidden", "true");
  } else {
    el.removeAttribute("aria-hidden");
  }
}

function isHoneypotTripped(form: HTMLFormElement): boolean {
  const trap = form.querySelector<HTMLInputElement>('input[name="company"]');
  return Boolean(trap?.value?.trim());
}

/**
 * Branche validation, anti-bot léger, rate limit et envoi EmailJS avec messages utilisateur sûrs.
 */
export function setupContactForm(
  form: HTMLFormElement,
  { serviceId, templateId, publicKey }: ContactFormOptions,
): void {
  emailjs.init(publicKey);

  const feedback = form.querySelector<HTMLElement>("#contact-form-feedback");

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();

    const submitBtn = form.querySelector<HTMLButtonElement>(".btn--submit");
    setSubmitLoading(submitBtn);
    setFeedback(feedback, "hidden", "");

    if (!serviceId) {
      console.error(
        "EmailJS : définissez VITE_EMAILJS_SERVICE_ID dans .env.local. https://dashboard.emailjs.com/admin",
      );
      setFeedback(
        feedback,
        "error",
        `Configuration incomplète : ajoutez VITE_EMAILJS_SERVICE_ID dans .env.local puis redémarrez le serveur. En attendant : ${FALLBACK_EMAIL}`,
      );
      if (submitBtn) restoreSubmitButton(submitBtn);
      return;
    }

    if (isHoneypotTripped(form)) {
      if (import.meta.env.DEV) {
        console.warn("[contact] Honeypot déclenché — envoi ignoré.");
      }
      form.reset();
      setFeedback(
        feedback,
        "success",
        "Merci, votre message a bien été transmis. Je vous répondrai bientôt.",
      );
      if (submitBtn) restoreSubmitButton(submitBtn);
      return;
    }

    const raw = new FormData(form);
    const payload = normalizeContactPayload(raw);
    const validation = validateContactPayload(payload);
    if (!validation.ok) {
      setFeedback(feedback, "error", validation.errors.join(" "));
      if (submitBtn) restoreSubmitButton(submitBtn);
      return;
    }

    const rate = checkContactRateLimit();
    if (!rate.ok) {
      setFeedback(
        feedback,
        "info",
        `Limite d’envoi atteinte pour le moment. Réessayez dans ${formatRetryMinutes(rate.retryAfterMs)}.`,
      );
      if (submitBtn) restoreSubmitButton(submitBtn);
      return;
    }

    recordContactAttempt();

    const fullName = `${payload.firstname} ${payload.name}`.trim();
    const templateParams = {
      title: fullName || "Portfolio",
      name: fullName,
      email: payload.email,
      time: new Date().toLocaleString("fr-FR", {
        dateStyle: "full",
        timeStyle: "short",
      }),
      message:
        payload.phone.trim() !== ""
          ? `${payload.message}\n\n---\nTéléphone : ${payload.phone}`
          : payload.message,
    };

    emailjs
      .send(serviceId, templateId, templateParams)
      .then(() => {
        setFeedback(
          feedback,
          "success",
          "Message envoyé avec succès. Je vous répondrai bientôt.",
        );
        form.reset();
      })
      .catch((error: unknown) => {
        releaseLastContactAttempt();
        if (import.meta.env.DEV) {
          console.error("[contact]", getContactSendDiagnostic(error));
        } else {
          console.error(
            "Erreur envoi contact",
            error instanceof EmailJSResponseStatus ? error.status : "unknown",
          );
        }
        setFeedback(feedback, "error", getContactSendUserMessage(error));
      })
      .finally(() => {
        if (submitBtn) restoreSubmitButton(submitBtn);
      });
  });
}
