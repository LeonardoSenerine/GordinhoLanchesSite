/**
 * Consentimento de cookies de terceiros (LGPD).
 *
 * O site não grava cookies próprios. O único conteúdo de terceiros que grava cookies é o
 * mapa do Google (seção Visite). A escolha da pessoa fica no localStorage do navegador —
 * isso é armazenamento essencial para lembrar a própria escolha e está descrito em /cookies.
 */
export type Consent = "accepted" | "essential";

const KEY = "gordinho-consent-v1";
const CHANGE = "gordinho:consent-change";
const OPEN = "gordinho:consent-open";

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "accepted" || v === "essential" ? v : null;
  } catch {
    return null; // navegação privada / armazenamento bloqueado
  }
}

export function saveConsent(value: Consent) {
  try {
    window.localStorage.setItem(KEY, value);
  } catch {}
  window.dispatchEvent(new Event(CHANGE));
}

/** Assina mudanças (nesta aba e em outras) — para useSyncExternalStore. */
export function subscribeConsent(onChange: () => void) {
  const onStorage = (e: StorageEvent) => e.key === KEY && onChange();
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Reabre o aviso (link "Preferências de cookies" no rodapé). */
export function openConsentPreferences() {
  window.dispatchEvent(new Event(OPEN));
}
export function subscribeOpenPreferences(onOpen: () => void) {
  window.addEventListener(OPEN, onOpen);
  return () => window.removeEventListener(OPEN, onOpen);
}
