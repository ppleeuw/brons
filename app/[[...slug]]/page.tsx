import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, splitPath, type Lang } from "@/lib/i18n";
import { getBronsSite, getSite } from "@/lib/content";
import { IS_BRONS } from "@/lib/brand";
import { BRONS_NOINDEX, BRONS_PATHS, bronsJsonLd, bronsMeta, renderBrons } from "@/components/brons/route";
import { BASE as BASE_PATH, SITE_URL } from "@/lib/base";
import { FAQS } from "@/content/faqs";
import { existsSync } from "fs";
import { join } from "path";
import { AboutPage, AgentsPage, ArticlePage, ARTICLES, AskPage, CareersPage, ConsolePage, CustomersPage, DemoPage, HomePage, IntegrationsPage, PricingRoute, PrivacyPage, ProductPage, ResourcesPage, SpecialtiesIndex, SpecialtyPage, StoryPage, TermsPage, SafetyPage, CookiesPage } from "@/components/site/Pages";

type Params = { slug?: string[] };

const STATIC = ["", "product", "product/console", "product/ask-nekaf", "product/agents", "product/integrations", "pricing", "specialties", "customers", "about", "resources", "careers", "demo", "privacy", "terms", "safety-compliance", "cookies"];

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  /* Brons has its own, smaller set of pages (components/brons) */
  if (IS_BRONS) return LOCALES.flatMap((lang) => BRONS_PATHS.map((p) => ({ slug: [...(lang === "en" ? [] : [lang]), ...p.split("/").filter(Boolean)] })));
  const out: Params[] = [];
  for (const lang of LOCALES) {
    const site = getSite(lang);
    const prefix = lang === "en" ? [] : [lang];
    const paths = [
      ...STATIC,
      ...site.specialties.pages.map((p) => "specialties/" + p.slug),
      ...site.customers.stories.map((s) => "customers/" + s.slug),
      ...(ARTICLES[lang] || ARTICLES.en).map((a) => "resources/" + a.slug),
    ];
    for (const p of paths) out.push({ slug: [...prefix, ...p.split("/").filter(Boolean)] });
  }
  return out;
}

function resolve(slug: string[] = []) {
  const { lang, path } = splitPath(slug);
  const site = getSite(lang);
  return { lang, path, site };
}

/** Title and description for a path, shared by the metadata and the structured data. */
function metaFor(path: string, lang: string, site: ReturnType<typeof getSite>) {
  const seg = path.split("/").filter(Boolean);
  let m: { title: string; description: string } = site.home.meta;
  const map: Record<string, { title: string; description: string }> = {
    "/product": site.product.meta, "/product/console": site.consolePage.meta, "/product/ask-nekaf": site.askNekaf.meta, "/product/agents": site.agentsPage.meta, "/product/integrations": site.integrations.meta,
    "/pricing": site.pricing.meta, "/specialties": site.specialties.meta, "/customers": site.customers.meta, "/about": site.about.meta, "/resources": site.resources.meta, "/careers": site.careers.meta, "/demo": site.demo.meta,
    "/privacy": { title: site.legal.privacy.title + site.meta.titleSuffix, description: site.meta.description }, "/terms": { title: site.legal.terms.title + site.meta.titleSuffix, description: site.meta.description },
    "/safety-compliance": { title: site.legal.safety.title + site.meta.titleSuffix, description: site.legal.safety.description || site.meta.description }, "/cookies": { title: site.legal.cookies.title + site.meta.titleSuffix, description: site.legal.cookies.description || site.meta.description },
  };
  if (map[path]) m = map[path];
  else if (seg[0] === "specialties") m = site.specialties.pages.find((p) => p.slug === seg[1])?.meta || m;
  else if (seg[0] === "customers") m = site.customers.stories.find((p) => p.slug === seg[1])?.meta || m;
  else if (seg[0] === "resources") { const a = (ARTICLES[lang] || ARTICLES.en).find((x) => x.slug === seg[1]); if (a) m = { title: a.title + site.meta.titleSuffix, description: a.description }; }
  return m;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const { lang, path, site } = resolve(slug);
  const seg = path.split("/").filter(Boolean);
  const m = IS_BRONS ? bronsMeta(path, getBronsSite(lang as Lang)) : metaFor(path, lang, site);
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = `${SITE_URL}${l === "en" ? path || "/" : `/${l}${path === "/" ? "" : path}`}`;
  languages["x-default"] = languages.en;
  const canonical = `${SITE_URL}${lang === "en" ? path : `/${lang}${path === "/" ? "" : path}`}`;
  const key = path === "/" ? "home" : path.replace(/^\//, "");
  const og = existsSync(join(process.cwd(), "public/og", lang, key + ".png")) ? `${SITE_URL}/og/${lang}/${key}.png` : `${SITE_URL}/og/${lang}.png`;
  const locale = lang === "nl" ? "nl_NL" : lang === "de" ? "de_DE" : "en_US";
  return {
    title: m.title, description: m.description, ...(IS_BRONS && BRONS_NOINDEX.includes(path) ? { robots: { index: false, follow: true } } : {}), alternates: { canonical, languages }, icons: { icon: [{ url: `${BASE_PATH}/favicon.ico`, sizes: "32x32" }, { url: `${BASE_PATH}/icon.svg`, type: "image/svg+xml" }], apple: `${BASE_PATH}/apple-icon.png` },
    openGraph: { title: m.title, description: m.description, siteName: "Nekaf", locale, type: "website", images: [{ url: og, width: 1200, height: 630, alt: m.title }] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [og] },
  };
}

const BASE = SITE_URL;
/** Structured data: the organisation on every page, the FAQ on pricing, the service on product pages. */
function jsonLd(path: string, lang: string, site: ReturnType<typeof getSite>) {
  const org = { "@type": "Organization", "@id": `${BASE}/#org`, name: "Nekaf", url: BASE, logo: `${BASE}/og/${lang}.png`, contactPoint: [{ "@type": "ContactPoint", telephone: "+1-435-324-0610", contactType: "sales", areaServed: "US", availableLanguage: ["en"] }, { "@type": "ContactPoint", telephone: "+31-970-065-32593", contactType: "sales", areaServed: "NL", availableLanguage: ["nl", "en"] }], sameAs: ["https://www.linkedin.com/company/nekaf"], description: "Nekaf provides AI voice agents for automotive service businesses: independent garages, dealerships, body shops and tire centers in the Netherlands, Germany and the United States. The agent answers customer calls, books and moves service appointments, tells callers when their car is ready and routes breakdowns by the workshop's own rules.", founder: [{ "@id": `${BASE}/about#peter-paul-de-leeuw` }, { "@id": `${BASE}/about#thomas-brits` }], address: [{ "@type": "PostalAddress", addressLocality: "Amsterdam", addressCountry: "NL" }], areaServed: ["NL", "DE", "US", "EU"] };
  const pageUrl = `${BASE}${lang === "en" ? "" : "/" + lang}${path === "/" ? "/" : path}`;
  const meta = metaFor(path, lang, site);
  const website = { "@type": "WebSite", "@id": `${BASE}/#website`, url: BASE, name: "Nekaf", publisher: { "@id": `${BASE}/#org` }, inLanguage: ["en", "nl", "de"] };
  const webpage: Record<string, unknown> = { "@type": "WebPage", "@id": pageUrl, url: pageUrl, name: meta.title, description: meta.description, inLanguage: lang, isPartOf: { "@id": `${BASE}/#website` }, about: { "@id": `${BASE}/#org` } };
  const founders = site.about.founders.people.map((f) => ({ "@type": "Person", "@id": `${BASE}/about#${f.name.toLowerCase().replace(/\s+/g, "-")}`, name: f.name, jobTitle: f.role, description: f.text, image: new URL(BASE).origin + f.image, worksFor: { "@id": `${BASE}/#org` }, url: `${BASE}${lang === "en" ? "" : "/" + lang}/about` }));
  const graph: Record<string, unknown>[] = [org, website, webpage, ...founders];
  const seg = path.split("/").filter(Boolean);
  const prefix = lang === "en" ? "" : "/" + lang;
  const label = (i: number): string => {
    const p = "/" + seg.slice(0, i + 1).join("/");
    const known: Record<string, string> = { "/product": site.product.hero.title, "/product/console": site.consolePage.hero.title, "/product/ask-nekaf": site.askNekaf.hero.title, "/product/agents": site.agentsPage.hero.title, "/product/integrations": site.integrations.hero.title, "/pricing": site.pricing.title, "/specialties": site.specialties.title, "/customers": site.customers.title, "/about": site.about.title, "/resources": site.resources.title, "/careers": site.careers.title, "/demo": site.demo.title };
    if (known[p]) return known[p].replace(/\n/g, " ");
    if (seg[0] === "specialties" && i === 1) return site.specialties.pages.find((x) => x.slug === seg[1])?.name || seg[1];
    if (seg[0] === "customers" && i === 1) return site.customers.stories.find((x) => x.slug === seg[1])?.customer || seg[1];
    if (seg[0] === "resources" && i === 1) return (ARTICLES[lang] || ARTICLES.en).find((x) => x.slug === seg[1])?.title || seg[1];
    return seg[i];
  };
  if (seg.length) { webpage.breadcrumb = { "@id": `${pageUrl}#breadcrumb` }; }
  if (seg.length) graph.push({ "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Nekaf", item: `${BASE}${prefix}/` }, ...seg.map((_, i) => ({ "@type": "ListItem", position: i + 2, name: label(i), item: `${BASE}${prefix}/${seg.slice(0, i + 1).join("/")}` }))] });
  if (seg[0] === "resources" && seg[1]) { const a = (ARTICLES[lang] || ARTICLES.en).find((x) => x.slug === seg[1]); if (a) graph.push({ "@type": "Article", headline: a.title, description: a.description, inLanguage: lang, datePublished: "2026-09-01", dateModified: "2026-09-11", author: { "@id": `${BASE}/#org` }, publisher: { "@id": `${BASE}/#org` }, mainEntityOfPage: `${BASE}${prefix}${path}`, image: `${BASE}/og/${lang}.png` }); }
  const faq = FAQS[lang]?.[path];
  if (faq) graph.push({ "@type": "FAQPage", mainEntity: faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  if (path === "/pricing") graph.push({ "@type": "FAQPage", mainEntity: site.pricing.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
  if (path === "/" || path.startsWith("/product") || path === "/pricing") graph.push({ "@type": "Service", "@id": `${BASE}/#service`, name: "Nekaf AI voice agents", provider: { "@id": `${BASE}/#org` }, serviceType: "AI voice agent for automotive service businesses", areaServed: ["US", "NL", "DE"], description: site.home.meta.description, offers: { "@type": "Offer", price: "299", priceCurrency: "USD", priceSpecification: { "@type": "UnitPriceSpecification", price: "299", priceCurrency: "USD", unitText: "MONTH" } } });
  if (path === "/" || path.startsWith("/product") || path === "/pricing") graph.push({ "@type": "SoftwareApplication", "@id": `${BASE}/#app`, name: "Nekaf", applicationCategory: "BusinessApplication", applicationSubCategory: "AI voice agent for garages and dealerships", operatingSystem: "Web", url: `${BASE}${lang === "en" ? "" : "/" + lang}/product`, description: meta.description, provider: { "@id": `${BASE}/#org` }, offers: { "@type": "Offer", price: lang === "en" ? "299" : "279", priceCurrency: lang === "en" ? "USD" : "EUR", url: `${BASE}${lang === "en" ? "" : "/" + lang}/pricing`, description: site.pricing.from } });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const { lang, path, site } = resolve(slug);
  if (IS_BRONS) {
    const bsite = getBronsSite(lang as Lang);
    const bpage = renderBrons({ site: bsite, lang: lang as Lang, path });
    if (!bpage) notFound();
    return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: bronsJsonLd(path, lang, bsite) }} />{bpage}</>;
  }
  const ctx = { site, lang: lang as Lang, path };
  const seg = path.split("/").filter(Boolean);
  const ld = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(path, lang, site) }} />;
  const page = render();
  if (!page) notFound();
  return <>{ld}{page}</>;

  function render() {
  switch (path) {
    case "/": return <HomePage {...ctx} />;
    case "/product": return <ProductPage {...ctx} />;
    case "/product/console": return <ConsolePage {...ctx} />;
    case "/product/ask-nekaf": return <AskPage {...ctx} />;
    case "/product/agents": return <AgentsPage {...ctx} />;
    case "/product/integrations": return <IntegrationsPage {...ctx} />;
    case "/pricing": return <PricingRoute {...ctx} />;
    case "/specialties": return <SpecialtiesIndex {...ctx} />;
    case "/customers": return <CustomersPage {...ctx} />;
    case "/about": return <AboutPage {...ctx} />;
    case "/resources": return <ResourcesPage {...ctx} />;
    case "/careers": return <CareersPage {...ctx} />;
    case "/demo": return <DemoPage {...ctx} />;
    case "/privacy": return <PrivacyPage {...ctx} />;
    case "/terms": return <TermsPage {...ctx} />;
    case "/safety-compliance": return <SafetyPage {...ctx} />;
    case "/cookies": return <CookiesPage {...ctx} />;
  }
  if (seg[0] === "specialties" && seg[1]) { const p = site.specialties.pages.find((x) => x.slug === seg[1]); if (p) return <SpecialtyPage {...ctx} page={p} />; }
  if (seg[0] === "customers" && seg[1]) { const s = site.customers.stories.find((x) => x.slug === seg[1]); if (s) return <StoryPage {...ctx} story={s} />; }
  if (seg[0] === "resources" && seg[1]) { const a = (ARTICLES[lang] || ARTICLES.en).find((x) => x.slug === seg[1]); if (a) return <ArticlePage {...ctx} article={a} />; }
  return null;
  }
}
