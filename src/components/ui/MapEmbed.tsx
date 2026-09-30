"use client";

import { useState } from "react";
import { mapsEmbedLink } from "@/config/site";
import { MapPinIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/Button";
import { useConsent } from "@/components/consent/useConsent";

/**
 * Mapa do Google (conteúdo de terceiros com cookies). Carrega sozinho só se a pessoa
 * aceitou os cookies no aviso; senão, só quando ela clicar em "Mostrar mapa".
 */
export function MapEmbed() {
  const [clicked, setClicked] = useState(false);
  const consent = useConsent();

  if (clicked || consent === "accepted") {
    return (
      <iframe
        title="Mapa com a localização do Gordinho Lanches"
        src={mapsEmbedLink()}
        className="size-full min-h-80 border-0 grayscale-[.3]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="flex size-full min-h-80 flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_center,var(--color-ink-2),var(--color-charcoal))] p-8 text-center">
      <MapPinIcon className="size-12 animate-float text-brand-red" />
      <p className="max-w-xs text-cream/70">
        O mapa vem do Google Maps, que usa cookies. Ele só carrega se você pedir.
      </p>
      <Button variant="light" onClick={() => setClicked(true)}>
        Mostrar mapa
      </Button>
    </div>
  );
}
