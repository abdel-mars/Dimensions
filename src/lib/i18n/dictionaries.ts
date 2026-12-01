import "server-only";
import type { Locale, Dictionary } from "@/types/content";
import { en } from "@/content/dictionaries/en";
import { fr } from "@/content/dictionaries/fr";
import { ar } from "@/content/dictionaries/ar";

const dictionaries: Record<Locale, Dictionary> = { en, fr, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
