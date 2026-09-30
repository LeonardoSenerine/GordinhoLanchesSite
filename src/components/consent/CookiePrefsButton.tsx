"use client";

import { openConsentPreferences } from "@/lib/consent";

/** Link do rodapé que reabre o aviso de cookies para mudar a escolha. */
export function CookiePrefsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentPreferences} className={className}>
      Preferências de cookies
    </button>
  );
}
