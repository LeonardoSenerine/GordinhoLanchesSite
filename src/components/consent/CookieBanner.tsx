"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { saveConsent, subscribeOpenPreferences } from "@/lib/consent";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useConsent } from "./useConsent";

/**
 * Aviso de cookies. Aparece enquanto não houver escolha e pode ser reaberto pelo rodapé.
 * - "Aceitar": o mapa do Google carrega sozinho na seção Visite;
 * - "Só o essencial": o mapa só carrega se a pessoa clicar nele.
 */
export function CookieBanner() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);

  useEffect(() => subscribeOpenPreferences(() => setReopened(true)), []);

  const visible = consent === null || reopened;
  if (consent === "pending" || !visible) return null;

  const choose = (value: "accepted" | "essential") => {
    saveConsent(value);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className={cn(
        "fixed inset-x-3 bottom-20 z-[70] mx-auto max-w-3xl animate-[menu-in_.5s_var(--ease-brand)_both] rounded-3xl bg-ink-2/95 p-5 text-cream shadow-2xl ring-1 shadow-black/60 ring-cream/10 backdrop-blur sm:p-6 lg:right-auto lg:bottom-6 lg:left-6 lg:mx-0 lg:max-w-2xl",
      )}
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center">
        <div className="flex-1">
          <p className="font-display text-lg uppercase">Cookies, só se você quiser 🍪</p>
          <p className="mt-1 text-sm text-cream/75">
            O site do Gordinho não usa cookies próprios nem de publicidade. O único conteúdo de fora que usa
            cookies é o mapa do Google, na seção Visite. Você decide se ele carrega sozinho.{" "}
            <Link href="/cookies" className="font-bold text-brand-mustard underline-offset-4 hover:underline">
              Saiba mais
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <Button variant="outline" onClick={() => choose("essential")}>
            Só o essencial
          </Button>
          <Button onClick={() => choose("accepted")}>Aceitar</Button>
        </div>
      </div>
    </div>
  );
}
