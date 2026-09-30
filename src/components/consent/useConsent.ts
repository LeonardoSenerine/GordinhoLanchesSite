"use client";

import { useSyncExternalStore } from "react";
import { readConsent, subscribeConsent, type Consent } from "@/lib/consent";

/**
 * Escolha de cookies atual. No servidor e na hidratação retorna "pending"
 * (o HTML estático não sabe o que a pessoa escolheu).
 */
export function useConsent(): Consent | null | "pending" {
  return useSyncExternalStore(subscribeConsent, readConsent, () => "pending" as const);
}
