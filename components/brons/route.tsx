/* Routing, metadata and structured data for the Brons site. app/[[...slug]]/page.tsx and app/sitemap.ts hand over to
   these when NEXT_PUBLIC_BRAND=brons. */
import type { ReactElement } from "react";
import type { BronsSite } from "@/content/brons/types";
import { SITE_URL } from "@/lib/base";
import { CONTACT_LIVE } from "@/content/brons/contact";
import { BronsAbout, BronsContact, BronsDemo, BronsHome, BronsLegalPage, BronsProduct, BronsSignIn, type BronsCtx } from "./Pages";

/** Every page of the Brons site, without the language prefix. */
export const BRONS_PATHS = ["", "product", "about", "demo", "privacy", "terms", "safety-compliance", "cookies", "sign-in", ...(CONTACT_LIVE ? ["contact"] : [])];
/** Pages that search engines should not list. */
export const BRONS_NOINDEX = ["/sign-in"];
/** The pages listed in the sitemap (the booking page and the contract documents are left out, as on the Nekaf site). */
export const BRONS_SITEMAP = ["", "product", "about", ...(CONTACT_LIVE ? ["contact"] : []), "safety-compliance", "cookies"];

export function bronsMeta(path: string, site: BronsSite): { title: string; description: string } {
  const sfx = site.meta.titleSuffix;
  const map: Record<string, { title: string; description: string }> = {
    "/": site.home.meta,
    "/product": site.product.meta,
    "/about": site.about.meta,
    "/demo": site.demo.meta,
    "/sign-in": site.signin.meta,
    "/contact": site.contact.meta,
    "/privacy": { title: site.legal.privacy.title + sfx, description: site.meta.description },
    "/terms": { title: site.legal.terms.title + sfx, description: site.meta.description },
    "/safety-compliance": { title: site.legal.safety.title + sfx, description: site.legal.safety.description || site.meta.description },
    "/cookies": { title: site.legal.cookies.title + sfx, description: site.legal.cookies.description || site.meta.description },
  };
  return map[path] || site.home.meta;
}

export function renderBrons(ctx: BronsCtx): ReactElement | null {
  switch (ctx.path) {
    case "/": return <BronsHome {...ctx} />;
    case "/product": return <BronsProduct {...ctx} />;
    case "/about": return <BronsAbout {...ctx} />;
    case "/demo": return <BronsDemo {...ctx} />;
    case "/sign-in": return <BronsSignIn {...ctx} />;
    case "/contact": return CONTACT_LIVE ? <BronsContact {...ctx} /> : null;
    case "/privacy": return <BronsLegalPage {...ctx} doc="privacy" />;
    case "/terms": return <BronsLegalPage {...ctx} doc="terms" />;
    case "/safety-compliance": return <BronsLegalPage {...ctx} doc="safety" />;
    case "/cookies": return <BronsLegalPage {...ctx} doc="cookies" />;
  }
  return null;
}

/** Structured data: the organisation, the site, the page and the founder everywhere; the product on home and how it works; the FAQ on how it works. */
export function bronsJsonLd(path: string, lang: string, site: BronsSite): string {
  const BASE = SITE_URL;
  const prefix = lang === "en" ? "" : "/" + lang;
  const meta = bronsMeta(path, site);
  const pageUrl = `${BASE}${prefix}${path === "/" ? "/" : path}`;
  const founders = site.about.founders.people.map((f) => ({ "@type": "Person", "@id": `${BASE}/about#${f.name.toLowerCase().replace(/\s+/g, "-")}`, name: f.name, jobTitle: f.role, description: f.text, image: new URL(BASE).origin + f.image, worksFor: { "@id": `${BASE}/#org` }, url: `${BASE}${prefix}/about` }));
  const org = { "@type": "Organization", "@id": `${BASE}/#org`, name: site.meta.name, url: BASE, logo: `${BASE}/og/${lang}.png`, description: site.meta.description, founder: founders.map((f) => ({ "@id": f["@id"] })), address: [{ "@type": "PostalAddress", addressLocality: "Amsterdam", addressCountry: "NL" }], areaServed: ["NL", "DE", "US", "EU"] };
  const website = { "@type": "WebSite", "@id": `${BASE}/#website`, url: BASE, name: site.meta.name, publisher: { "@id": `${BASE}/#org` }, inLanguage: ["en", "nl", "de"] };
  const webpage: Record<string, unknown> = { "@type": "WebPage", "@id": pageUrl, url: pageUrl, name: meta.title, description: meta.description, inLanguage: lang, isPartOf: { "@id": `${BASE}/#website` }, about: { "@id": `${BASE}/#org` } };
  const graph: Record<string, unknown>[] = [org, website, webpage, ...founders];
  if (path !== "/") {
    webpage.breadcrumb = { "@id": `${pageUrl}#breadcrumb` };
    const name = meta.title.replace(site.meta.titleSuffix, "");
    graph.push({ "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: site.meta.name, item: `${BASE}${prefix}/` }, { "@type": "ListItem", position: 2, name, item: `${BASE}${prefix}${path}` }] });
  }
  if (path === "/" || path === "/product") graph.push({ "@type": "SoftwareApplication", "@id": `${BASE}/#app`, name: site.meta.name, applicationCategory: "BusinessApplication", applicationSubCategory: "Voice agent for warranty documentation in car dealerships", operatingSystem: "Web, iOS, Android", url: `${BASE}${prefix}/product`, description: site.home.meta.description, provider: { "@id": `${BASE}/#org` } });
  if (path === "/product") graph.push({ "@type": "FAQPage", mainEntity: site.product.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}
