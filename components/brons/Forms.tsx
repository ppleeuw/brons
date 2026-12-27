"use client";
/* The two forms of the Brons site.
   SignInForm is a placeholder for the product sign-in: there are no accounts on this site, so it sends nothing anywhere,
   keeps nothing, and always answers that no account was found for the address.
   ContactForm posts the message to the form relay configured in content/brons/contact.ts, which forwards it by e-mail. */
import { useEffect, useState, type FormEvent } from "react";
import type { ContactPage, SignInPage } from "@/content/brons/types";
import { CONTACT_FORM } from "@/content/brons/contact";
import { BTN_PRIMARY, LG } from "@/components/tpl/ui";

/** True once the page scripts run. Until then the submit buttons stay disabled, so a form can never fall back to a plain
 *  browser submit, which would put what was typed into the address bar. */
function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

type SignInProps = { t: SignInPage; helpHref: string; forgotHref?: string };

export function SignInForm({ t, helpHref, forgotHref }: SignInProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<"idle" | "working" | "failed">("idle");
  const ready = useReady();

  function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "working") return;
    setState("working");
    // No request is made: the address and the password stay in this browser tab and the password is cleared again.
    window.setTimeout(() => { setPassword(""); setState("failed"); }, 900);
  }

  return (
    <form className="bw-form" method="post" onSubmit={submit}>
      <label className="bw-field">
        {t.email}
        <input className="bw-input" type="email" name="email" autoComplete="username" required value={email} onChange={(e) => { setEmail(e.target.value); if (state === "failed") setState("idle"); }} />
      </label>
      <label className="bw-field">
        {t.password}
        <input className="bw-input" type="password" name="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {state === "failed" && <p className="bw-alert bw-alert-error" role="alert">{t.error}</p>}
      <button className={BTN_PRIMARY + LG + " bw-submit"} type="submit" disabled={!ready || state === "working"}>{state === "working" ? t.working : t.submit}</button>
      <div className="bw-form-foot">
        {forgotHref ? <a href={forgotHref}>{t.forgot}</a> : <span />}
      </div>
      <p className="bw-form-note">{t.help.text} <a href={helpHref}>{t.help.link.label}</a></p>
    </form>
  );
}

type ContactProps = { t: ContactPage["form"]; lang: string; privacyHref: string };
type Fields = { name: string; company: string; email: string; phone: string; message: string; website: string };
const EMPTY: Fields = { name: "", company: "", email: "", phone: "", message: "", website: "" };

export function ContactForm({ t, lang, privacyHref }: ContactProps) {
  const [f, setF] = useState<Fields>(EMPTY);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const ready = useReady();
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((p) => ({ ...p, [k]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    // "website" is a field people never see; a filled one means a script wrote it, so nothing is sent.
    if (f.website) { setState("sent"); return; }
    setState("sending");
    try {
      const res = await fetch(CONTACT_FORM.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: CONTACT_FORM.accessKey,
          subject: "Brons website: " + (f.company || f.name),
          from_name: "Brons website",
          name: f.name, company: f.company, email: f.email, phone: f.phone, message: f.message,
          language: lang, page: window.location.pathname,
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json && json.success) { setF(EMPTY); setState("sent"); } else setState("failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <div className="bw-alert bw-alert-ok" role="status">
        <strong>{t.success.title}</strong>
        <span>{t.success.text}</span>
      </div>
    );
  }

  return (
    <form className="bw-form" method="post" onSubmit={submit}>
      <div className="bw-form-row">
        <label className="bw-field">{t.name}<input className="bw-input" type="text" name="name" autoComplete="name" required maxLength={120} value={f.name} onChange={set("name")} /></label>
        <label className="bw-field">{t.company}<input className="bw-input" type="text" name="company" autoComplete="organization" required maxLength={160} value={f.company} onChange={set("company")} /></label>
      </div>
      <div className="bw-form-row">
        <label className="bw-field">{t.email}<input className="bw-input" type="email" name="email" autoComplete="email" required maxLength={200} value={f.email} onChange={set("email")} /></label>
        <label className="bw-field"><span>{t.phone} <small>({t.optional})</small></span><input className="bw-input" type="tel" name="phone" autoComplete="tel" maxLength={40} value={f.phone} onChange={set("phone")} /></label>
      </div>
      <label className="bw-field">{t.message}<textarea className="bw-input" name="message" required maxLength={4000} value={f.message} onChange={set("message")} /></label>
      <div className="bw-hp" aria-hidden="true"><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></label></div>
      {state === "failed" && <p className="bw-alert bw-alert-error" role="alert">{t.error}</p>}
      <button className={BTN_PRIMARY + LG + " bw-submit"} type="submit" disabled={!ready || state === "sending"}>{state === "sending" ? t.sending : t.submit}</button>
      <p className="bw-form-note">{t.privacy.text} <a href={privacyHref}>{t.privacy.link.label}</a></p>
    </form>
  );
}
