/* Pages of the Brons site (NEXT_PUBLIC_BRAND=brons): home, how it works, about, demo and the legal pages.
   The shell, the hero, the page headers, the FAQ, the call to action and the legal template are shared with the Nekaf site;
   the sections in between are specific to the voice-to-warranty proposition. */
import type { ReactNode } from "react";
import type { BronsSite, VisualKey } from "@/content/brons/types";
import type { Feature } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { href as lhref } from "@/lib/i18n";
import Shell from "@/components/Shell";
import Hero from "@/components/home/Hero";
import DemoBooking from "@/components/tpl/DemoBooking";
import Img from "@/components/tpl/Img";
import { LegalPage } from "@/components/tpl/Prose";
import { CTABlock, CenterHero, FaqSection, PageHero, ValuesSection } from "@/components/tpl/Sections";
import { BTN_OUTLINE, CenterHead, FeatureItem, LeftHead, SM, Section } from "@/components/tpl/ui";
import { Icon } from "@/components/tpl/Icons";
import { CheckVisual, ClaimView, ReviewVisual, SearchVisual, SpokenView, VoiceVisual } from "./Visuals";

export type BronsCtx = { site: BronsSite; lang: Lang; path: string };

/** Text beside an illustration, alternating sides. */
function Split({ title, lede, features, side, tone = "base", z = 3, children }: { title: string; lede: string; features: Feature[]; side: "left" | "right"; tone?: "base" | "product"; z?: number; children: ReactNode }) {
  const right = side === "right";
  return (
    <Section theme={tone === "product" ? "theme-product" : "theme-base"} z={z}>
      <LeftHead title={title} lede={lede} pad="pb-8 md:pb-14 xl:pb-14" />
      <div className="grid grid-cols-12 gap-grid-gutter gap-y-6">
        <div className={"relative col-span-12 md:row-start-1 md:col-span-6 " + (right ? "md:col-start-7" : "md:col-start-1")}>
          <figure className="bw-fig">{children}</figure>
        </div>
        <div className={"relative col-span-12 md:row-start-1 md:self-center md:col-span-5 " + (right ? "md:col-start-1" : "md:col-start-8")}>
          <ul className="flex flex-col gap-8">
            {features.map((f) => <FeatureItem key={f.title} {...f} />)}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Visual({ k, site }: { k: VisualKey; site: BronsSite }) {
  const v = site.visuals;
  const brons = site.home.example.spoken.brons;
  if (k === "voice") return <VoiceVisual v={v.voice} />;
  if (k === "claim") return <ClaimView c={site.home.example.claim} compact />;
  if (k === "check") return <CheckVisual v={v.check} brons={brons} />;
  if (k === "review") return <ReviewVisual v={v.review} />;
  return <SearchVisual v={v.search} />;
}

/* ---------- Home ---------- */
export function BronsHome({ site, lang, path }: BronsCtx) {
  const h = site.home;
  return (
    <Shell site={site} lang={lang} path={path} navVariant="transparent">
      <Hero h={h.hero} lang={lang} />

      <Section z={2}>
        <CenterHead title={h.problem.title} lede={h.problem.lede} />
        <div className="bw-grid bw-grid-3">
          {h.problem.items.map((it) => (
            <div key={it.title} className="bw-tile">
              <span className="bw-icon"><Icon name={it.icon} className="h-5 w-5" /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section theme="theme-tech" z={3} id="example">
        <CenterHead title={h.example.title} lede={h.example.lede} />
        <div className="bw-ex">
          <SpokenView {...h.example.spoken} />
          <ClaimView c={h.example.claim} />
        </div>
      </Section>

      <Section z={2} id="how">
        <CenterHead title={h.steps.title} lede={h.steps.lede} />
        <ol className="bw-grid bw-grid-4">
          {h.steps.items.map((s, i) => (
            <li key={s.title} className="bw-tile">
              <span className="bw-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex justify-center">
          <a className={BTN_OUTLINE + SM} href={lhref(lang, h.steps.cta.href)}>{h.steps.cta.label}</a>
        </div>
      </Section>

      <Section theme="theme-product" z={2}>
        <CenterHead title={h.team.title} lede={h.team.lede} />
        <div className="bw-grid bw-grid-3">
          {h.team.roles.map((r) => (
            <div key={r.title} className="bw-tile bw-role">
              <span className="bw-icon"><Icon name={r.icon} className="h-5 w-5" /></span>
              <h3>{r.title}</h3>
              <p className="bw-lead">{r.text}</p>
              <ul>
                {r.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Split title={h.knowledge.title} lede={h.knowledge.lede} features={h.knowledge.features} side="right" z={2}>
        <Visual k="search" site={site} />
      </Split>

      <Section theme="theme-product" z={2}>
        <CenterHead title={h.rollout.title} lede={h.rollout.lede} />
        <ol className="bw-grid bw-grid-3 bw-rollout">
          {h.rollout.steps.map((s, i) => (
            <li key={s.title} className="bw-tile">
              <span className="bw-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section z={2}>
        <CenterHead title={h.privacy.title} lede={h.privacy.lede} />
        <div className="bw-grid bw-grid-2">
          {h.privacy.items.map((it) => (
            <div key={it.title} className="bw-tile bw-row-tile">
              <span className="bw-icon"><Icon name={it.icon} className="h-5 w-5" /></span>
              <div>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a className={BTN_OUTLINE + SM} href={lhref(lang, h.privacy.link.href)}>{h.privacy.link.label}</a>
        </div>
      </Section>

      <CTABlock c={h.cta} lang={lang} />
    </Shell>
  );
}

/* ---------- How it works ---------- */
export function BronsProduct({ site, lang, path }: BronsCtx) {
  const p = site.product;
  return (
    <Shell site={site} lang={lang} path={path}>
      <PageHero hero={{ title: p.hero.title, subtitle: p.hero.subtitle, media: { kind: "image", src: p.hero.image.src, alt: p.hero.image.alt }, overlay: p.hero.overlay }} lang={lang} />
      {p.sections.map((s, i) => (
        <Split key={s.key} title={s.title} lede={s.lede} features={s.features} side={i % 2 === 0 ? "right" : "left"} tone={i % 2 === 0 ? "base" : "product"} z={6 - i}>
          <Visual k={s.visual} site={site} />
        </Split>
      ))}
      <FaqSection faq={p.faq} id="faq" />
      <CTABlock c={{ ...p.cta, secondary: undefined }} lang={lang} />
    </Shell>
  );
}

/* ---------- About ---------- */
export function BronsAbout({ site, lang, path }: BronsCtx) {
  const a = site.about;
  const cities = a.offices.text.split("{cities}");
  return (
    <Shell site={site} lang={lang} path={path}>
      <CenterHero title={a.title} lede={a.lede} image={a.image} lang={lang} />
      <Section z={1}>
        <div className="grid grid-cols-12 gap-grid-gutter gap-y-3">
          <div className="col-span-12 text-black md:col-span-7 md:col-start-1 text-headline-md"><h2>{a.statement.title}</h2></div>
          <div className="col-span-12 text-gray-400 md:col-span-5 md:col-start-8 xl:col-span-4 xl:col-start-9 text-body-md"><p className="my-6 first:mt-0 last:mb-0">{a.statement.text}</p></div>
        </div>
      </Section>
      <ValuesSection items={a.values} />
      <Section theme="theme-tech" z={1}>
        <CenterHead title={a.founders.title} lede={a.founders.lede} />
        <div className="grid grid-cols-12 gap-grid-gutter gap-y-6">
          {a.founders.people.map((p) => (
            <div key={p.name} className="col-span-12 flex flex-col gap-6 rounded-3xl bg-gray-700 p-6 md:col-span-10 md:col-start-2 md:flex-row md:p-8">
              <figure className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-gray-400"><Img alt={p.name} className="block h-full w-full object-cover" style={{ transform: "scale(1.18)", objectPosition: "58% 62%" }} src={p.image} /></figure>
              <div className="flex flex-col gap-2">
                <h3 className="text-headline-sm text-white">{p.name}</h3>
                <p className="text-label-md text-gray-200">{p.role}</p>
                <p className="mt-2 text-body-sm text-gray-100">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section z={1}>
        <div className="grid grid-cols-12 gap-grid-gutter gap-y-3">
          <div className="col-span-12 text-black md:col-span-3 md:col-start-1 xl:col-span-4 text-headline-lg"><h2>{a.offices.title}</h2></div>
          <div className="col-span-12 text-black md:col-span-8 md:col-start-5 xl:col-span-7 xl:col-start-6 text-headline-md">
            <p className="my-6 first:mt-0 last:mb-0">
              {cities[0]}
              {a.offices.cities.map((c) => <span key={c} className="text-green-350">{c}</span>)}
              {cities[1]}
            </p>
          </div>
        </div>
      </Section>
      <CTABlock c={a.cta} lang={lang} />
    </Shell>
  );
}

/* ---------- Demo and legal ---------- */
export function BronsDemo({ site, lang, path }: BronsCtx) {
  return (
    <Shell site={site} lang={lang} path={path} theme="theme-product">
      <DemoBooking d={site.demo} logos={[]} lang={lang} />
    </Shell>
  );
}

const CONTENTS: Record<string, string> = { en: "Contents", nl: "Inhoud", de: "Inhalt" };
export function BronsLegalPage({ site, lang, path, doc }: BronsCtx & { doc: keyof BronsSite["legal"] }) {
  return <Shell site={site} lang={lang} path={path}><LegalPage doc={site.legal[doc]} contentsLabel={CONTENTS[lang] || CONTENTS.en} /></Shell>;
}
