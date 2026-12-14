"use client";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function ContactForm({ sectors }: { sectors: string[] }) {
  const t = useTranslations("form");
  const locale = useLocale();
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [utm, setUtm] = useState("");

  // Captura silenciosa da origem da campanha (dark social tracking).
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
      const found = keys.filter((k) => p.get(k)).map((k) => `${k}=${p.get(k)}`).join("&");
      const ref = document.referrer ? `ref=${new URL(document.referrer).hostname}` : "";
      setUtm([found, ref].filter(Boolean).join(" | "));
    } catch { /* sem origem identificada */ }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, locale }) });
      setState(r.ok ? "ok" : "err");
    } catch { setState("err"); }
  }

  if (state === "ok") return <p role="status" className="rounded-card border border-ok/40 bg-white p-6 text-brand">{t("ok")}</p>;

  const input = "w-full rounded-field border border-brand/25 bg-white px-3 py-2.5 text-ink focus:outline focus:outline-2 focus:outline-copper";
  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2" noValidate={false}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div><label htmlFor="f-name" className="mb-1 block text-sm font-medium text-brand">{t("name")}</label><input id="f-name" name="name" required className={input} /></div>
      <div><label htmlFor="f-company" className="mb-1 block text-sm font-medium text-brand">{t("company")}</label><input id="f-company" name="company" required className={input} /></div>
      <div><label htmlFor="f-sector" className="mb-1 block text-sm font-medium text-brand">{t("sector")}</label>
        <select id="f-sector" name="sector" required className={input} defaultValue="">
          <option value="" disabled>{t("select")}</option>
          {sectors.map((s) => <option key={s} value={s}>{s}</option>)}
        </select></div>
      <div><label htmlFor="f-role" className="mb-1 block text-sm font-medium text-brand">{t("role")}</label><input id="f-role" name="role" className={input} /></div>
      <div><label htmlFor="f-origin" className="mb-1 block text-sm font-medium text-brand">{t("origin")}</label>
        <select id="f-origin" name="origin" required className={input} defaultValue="">
          <option value="" disabled>{t("select")}</option>
          {["google", "linkedin", "accountant", "event", "partner", "referral", "other"].map((k) => <option key={k} value={t(`origin_${k}`)}>{t(`origin_${k}`)}</option>)}
        </select></div>
      <input type="hidden" name="utm" value={utm} readOnly />
      <div><label htmlFor="f-whatsapp" className="mb-1 block text-sm font-medium text-brand">{t("whatsapp")}</label><input id="f-whatsapp" name="whatsapp" type="tel" className={input} /></div>
      <div><label htmlFor="f-email" className="mb-1 block text-sm font-medium text-brand">{t("email")}</label><input id="f-email" name="email" type="email" required className={input} /></div>
      <div className="md:col-span-2"><label htmlFor="f-message" className="mb-1 block text-sm font-medium text-brand">{t("message")}</label><textarea id="f-message" name="message" rows={5} required className={input} /></div>
      <div className="md:col-span-2 flex items-start gap-2 text-sm text-muted">
        <input id="f-consent" name="consent" type="checkbox" required className="mt-1 accent-copper-600" />
        <label htmlFor="f-consent">{t("consent")} <Link href="/privacidade" className="text-copper-600 underline">{t("privacy")}</Link>.</label>
      </div>
      {state === "err" && <p role="alert" className="md:col-span-2 text-sm text-err">{t("err")}</p>}
      <div className="md:col-span-2">
        <button type="submit" disabled={state === "sending"} className="rounded bg-copper px-6 py-3 font-semibold text-white hover:bg-copper-600 disabled:opacity-60">
          {state === "sending" ? t("sending") : t("submit")}
        </button>
      </div>
    </form>
  );
}
