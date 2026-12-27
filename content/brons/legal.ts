/** Legal documents for the Brons site. The privacy policy and the terms start from the shared documents in content/legal.ts
 *  and replace the parts that describe the product (voice notes and repair stories instead of customer calls); the Safety and
 *  Compliance page is written for Brons; the cookie policy is shared. One patch file per language: legal-en.ts, legal-nl.ts,
 *  legal-de.ts. */
import { LEGAL, type LegalDoc, type LegalSection } from "../legal";
import { COOKIES } from "../policies";
import type { Site } from "../types";

/** A section patch replaces the fields it names. In `paragraphs` and `items`, a null entry keeps the shared text at that position. */
export type SectionPatch = { title?: string; paragraphs?: (string | null)[]; items?: (string | null)[] };
export type DocPatch = { updated: string; intro: string; sections: Record<string, SectionPatch> };
export type BronsLegal = { privacy: DocPatch; terms: DocPatch; safety: LegalDoc };

const merge = (base: string[] | undefined, patch: (string | null)[] | undefined) =>
  patch ? patch.map((p, i) => (p === null ? (base || [])[i] : p)).filter((p): p is string => typeof p === "string") : base;

function apply(doc: LegalDoc, patch: DocPatch): LegalDoc {
  const sections = doc.sections.map((s): LegalSection => {
    const p = patch.sections[s.id];
    if (!p) return s;
    const items = merge(s.items, p.items);
    return { id: s.id, title: p.title || s.title, paragraphs: merge(s.paragraphs, p.paragraphs) || [], ...(items ? { items } : {}) };
  });
  return { ...doc, updated: patch.updated, intro: patch.intro, sections };
}

export function bronsLegal(lang: "en" | "nl" | "de", patch: BronsLegal): Site["legal"] {
  return { privacy: apply(LEGAL[lang].privacy, patch.privacy), terms: apply(LEGAL[lang].terms, patch.terms), safety: patch.safety, cookies: COOKIES[lang] };
}
