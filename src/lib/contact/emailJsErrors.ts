import { EmailJSResponseStatus } from "@emailjs/browser";

/**
 * Message affiché à l’utilisateur (sans fuite de détails techniques).
 * Le détail diagnostic est réservé à `import.meta.env.DEV` dans l’appelant.
 */
export function getContactSendUserMessage(error: unknown): string {
  if (error instanceof EmailJSResponseStatus) {
    if (error.status === 400) {
      return "La requête a été refusée. Vérifiez la configuration du formulaire ou réessayez plus tard.";
    }
    if (error.status === 403) {
      return "Envoi refusé (sécurité ou quota). Réessayez dans quelques minutes ou écrivez-moi directement à acsomer752@gmail.com.";
    }
    if (error.status === 412) {
      return "L’accès Gmail d’EmailJS a expiré. Reconnectez votre compte Gmail dans EmailJS, puis réessayez.";
    }
    if (error.status === 429) {
      return "Trop de tentatives. Patientez quelques minutes avant de réessayer.";
    }
    if (error.status >= 500) {
      return "Le service d’envoi est temporairement indisponible. Réessayez plus tard ou contactez-moi par courriel.";
    }
    return "L’envoi a échoué. Réessayez ou contactez-moi à acsomer752@gmail.com.";
  }

  if (error instanceof TypeError && error.message.includes("fetch")) {
    return "Problème de connexion. Vérifiez votre réseau puis réessayez.";
  }

  return "Une erreur inattendue s’est produite. Réessayez ou écrivez-moi à acsomer752@gmail.com.";
}

export function getContactSendDiagnostic(error: unknown): string {
  if (error instanceof EmailJSResponseStatus) {
    return `EmailJS ${error.status}: ${error.text}`;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return String(error);
}
