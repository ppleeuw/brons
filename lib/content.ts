import type { Site } from "@/content/types";
import en from "@/content/en";
import type { Lang } from "./i18n";
import type { BronsSite } from "@/content/brons/types";

const registry: Record<Lang, () => Site> = {
  en: () => en,
  nl: () => require("@/content/nl").default as Site,
  de: () => require("@/content/de").default as Site,
};

/** The Brons site has its own content (content/brons). A missing language is a build error, not a silent fallback. */
const bronsRegistry: Record<Lang, () => BronsSite> = {
  en: () => require("@/content/brons/en").default as BronsSite,
  nl: () => require("@/content/brons/nl").default as BronsSite,
  de: () => require("@/content/brons/de").default as BronsSite,
};
export function getBronsSite(lang: Lang): BronsSite {
  return bronsRegistry[lang]();
}

export function getSite(lang: Lang): Site {
  try {
    return registry[lang]();
  } catch {
    return en;
  }
}
