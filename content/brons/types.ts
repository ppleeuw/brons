/** Content model for the Brons site (NEXT_PUBLIC_BRAND=brons): a voice agent for the service bay that turns what a technician
 *  says into the warranty repair story. One object per language, same shape. Shell, navigation, footer, hero, about, demo and
 *  legal pages reuse the shapes of the shared model in content/types.ts. */
import type { Bubble, CTASection, Feature, Link, Site } from "../types";

export type SpokenLine = { who: "tech" | "brons"; at: string; text: string };
export type ClaimCard = {
  title: string;
  order: string;
  vehicle: string;
  rows: { label: string; text: string }[];
  chips: { label: string; value: string }[];
  checksTitle: string;
  checks: string[];
  status: string;
};
export type VisualKey = "voice" | "claim" | "check" | "review" | "search";
export type Visuals = {
  voice: { label: string; who: string; time: string; text: string };
  check: { title: string; items: { text: string; ok: boolean }[]; ask: string };
  review: { title: string; orderLabel: string; rows: { order: string; job: string; status: string; ok: boolean }[]; action: string };
  search: { query: string; count: string; results: { title: string; meta: string }[] };
};
export type IconCard = { icon: string; title: string; text: string };
export type Faq = { title: string; items: { q: string; a: string }[] };

export type SignInPage = {
  meta: { title: string; description: string };
  title: string; lede: string; email: string; password: string; submit: string; working: string; forgot: string; error: string;
  help: { text: string; link: Link };
};
export type ContactPage = {
  nav: string;
  meta: { title: string; description: string };
  title: string; lede: string;
  points: { icon: string; text: string }[];
  demo: { text: string; link: Link };
  form: {
    title: string; name: string; company: string; email: string; phone: string; message: string; optional: string;
    submit: string; sending: string; success: { title: string; text: string }; error: string;
    privacy: { text: string; link: Link };
  };
};

export type BronsSite = {
  lang: string;
  meta: Site["meta"];
  ui: Site["ui"];
  home: {
    meta: { title: string; description: string };
    hero: Site["home"]["hero"];
    problem: { title: string; lede: string; items: IconCard[] };
    example: { title: string; lede: string; spoken: { title: string; who: string; brons: string; lines: SpokenLine[] }; claim: ClaimCard };
    steps: { title: string; lede: string; items: { title: string; text: string }[]; cta: Link };
    team: { title: string; lede: string; roles: { icon: string; title: string; text: string; points: string[] }[] };
    knowledge: { title: string; lede: string; features: Feature[] };
    rollout: { title: string; lede: string; steps: { title: string; text: string }[] };
    privacy: { title: string; lede: string; items: IconCard[]; link: Link };
    cta: CTASection;
  };
  product: {
    meta: { title: string; description: string };
    hero: { title: string; subtitle: string; image: { src: string; alt: string }; overlay: Bubble[] };
    sections: { key: string; title: string; lede: string; visual: VisualKey; features: Feature[] }[];
    faq: Faq;
    cta: CTASection;
  };
  visuals: Visuals;
  about: Site["about"];
  demo: Site["demo"];
  legal: Site["legal"];
  signin: SignInPage;
  contact: ContactPage;
};
