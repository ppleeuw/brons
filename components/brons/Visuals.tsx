/* Illustrations for the Brons pages, drawn in markup so they stay sharp and follow the page language: a voice note being
   recorded, the repair story Brons writes from it, the check on what is missing, the review queue and the repair history.
   Styles live in app/styles/brons.css (the bw- classes). */
import type { ClaimCard, SpokenLine, Visuals } from "@/content/brons/types";
import { Symbol } from "@/components/Logo";

const BARS = [4, 7, 11, 6, 13, 9, 15, 8, 12, 5, 10, 14, 7, 9, 5, 11, 6, 8, 12, 6, 9, 13, 7, 10, 5, 8];

function Wave() {
  return (
    <div className="bw-wave" aria-hidden="true">
      {BARS.map((h, i) => <span key={i} style={{ height: h + 6, animationDelay: `${i * 0.07}s` }} />)}
    </div>
  );
}

const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="bw-tick"><circle cx="8" cy="8" r="8" fill="currentColor" /><path d="M4.6 8.3l2.3 2.3 4.6-5" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Open = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="bw-open"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2.4" /></svg>
);
const Mark = () => <span className="bw-mark"><Symbol className="h-4 w-4" /></span>;

/** The technician's spoken note as a transcript with times; questions Brons asks back are set apart. */
export function SpokenView({ title, who, brons, lines }: { title: string; who: string; brons: string; lines: SpokenLine[] }) {
  return (
    <div className="bw-spoken">
      <div className="bw-spoken-head">
        <p className="bw-kicker">{title}</p>
        <p className="bw-who"><span className="bw-rec" aria-hidden="true" />{who}</p>
      </div>
      <Wave />
      <ol className="bw-lines">
        {lines.map((l) => (
          <li key={l.at} className={"bw-line" + (l.who === "brons" ? " is-brons" : "")}>
            <time>{l.at}</time>
            <p>{l.who === "brons" && <b>{brons}: </b>}{l.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The repair story: complaint, cause and correction, the facts that belong to it and the checks it passed. */
export function ClaimView({ c, compact = false }: { c: ClaimCard; compact?: boolean }) {
  return (
    <div className={"bw-claim" + (compact ? " is-compact" : "")}>
      <div className="bw-claim-head">
        <div>
          <p className="bw-kicker">{c.title}</p>
          <p className="bw-claim-order">{c.order}</p>
          <p className="bw-claim-vehicle">{c.vehicle}</p>
        </div>
        <Mark />
      </div>
      <dl>
        {c.rows.map((r) => (
          <div key={r.label} className="bw-row"><dt>{r.label}</dt><dd>{r.text}</dd></div>
        ))}
      </dl>
      <ul className="bw-chips">
        {c.chips.map((ch) => <li key={ch.label} className="bw-chip">{ch.label} <b>{ch.value}</b></li>)}
      </ul>
      {!compact && (
        <div className="bw-checks">
          <p className="bw-kicker">{c.checksTitle}</p>
          <ul>
            {c.checks.map((t) => <li key={t}><Tick />{t}</li>)}
          </ul>
        </div>
      )}
      <p className="bw-status"><Tick />{c.status}</p>
    </div>
  );
}

export function VoiceVisual({ v }: { v: Visuals["voice"] }) {
  return (
    <div className="bw-card">
      <div className="bw-card-head">
        <p className="bw-who"><span className="bw-rec" aria-hidden="true" />{v.label}</p>
        <time className="bw-time">{v.time}</time>
      </div>
      <Wave />
      <p className="bw-said">{v.text}</p>
      <p className="bw-meta">{v.who}</p>
    </div>
  );
}

export function CheckVisual({ v, brons }: { v: Visuals["check"]; brons: string }) {
  return (
    <div className="bw-card">
      <div className="bw-card-head"><p className="bw-card-title">{v.title}</p><Mark /></div>
      <ul className="bw-list">
        {v.items.map((it) => <li key={it.text} className={it.ok ? "" : "is-open"}>{it.ok ? <Tick /> : <Open />}{it.text}</li>)}
      </ul>
      <p className="bw-ask"><b>{brons}: </b>{v.ask}</p>
    </div>
  );
}

export function ReviewVisual({ v }: { v: Visuals["review"] }) {
  return (
    <div className="bw-card">
      <div className="bw-card-head"><p className="bw-card-title">{v.title}</p><Mark /></div>
      <ul className="bw-queue">
        {v.rows.map((r) => (
          <li key={r.order}>
            <div><p className="bw-meta">{v.orderLabel} {r.order}</p><p className="bw-job">{r.job}</p></div>
            <span className={"bw-pill" + (r.ok ? " is-ok" : " is-open")}>{r.status}</span>
          </li>
        ))}
      </ul>
      <p className="bw-approve">{v.action}</p>
    </div>
  );
}

export function SearchVisual({ v }: { v: Visuals["search"] }) {
  return (
    <div className="bw-card">
      <p className="bw-search">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><path d="M20 20l-3.95-3.95M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        {v.query}
      </p>
      <p className="bw-meta">{v.count}</p>
      <ul className="bw-results">
        {v.results.map((r) => <li key={r.title}><p className="bw-job">{r.title}</p><p className="bw-meta">{r.meta}</p></li>)}
      </ul>
    </div>
  );
}
