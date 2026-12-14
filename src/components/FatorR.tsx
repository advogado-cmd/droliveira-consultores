"use client";
import { useState } from "react";
import type { ExtraPages } from "@/content/extra";

// Simulador de triagem do Fator R: calculo local, sem envio de dados.
export default function FatorR({ t }: { t: ExtraPages["accountants"]["simulator"] }) {
  const [payroll, setPayroll] = useState("");
  const [revenue, setRevenue] = useState("");
  const p = Number(payroll.replace(/\./g, "").replace(",", "."));
  const r = Number(revenue.replace(/\./g, "").replace(",", "."));
  const ok = p > 0 && r > 0;
  const factor = ok ? (p / r) * 100 : 0;
  return (
    <div className="rounded-card border border-brand/10 bg-white p-6">
      <h3 className="font-display text-xl text-brand">{t.title}</h3>
      <p className="mt-2 max-w-prose text-[15px] text-muted">{t.intro}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink">
          {t.payroll}
          <input inputMode="decimal" value={payroll} onChange={(e) => setPayroll(e.target.value)} className="mt-1 w-full rounded-field border border-brand/20 px-3 py-2 font-mono text-base focus:outline focus:outline-2 focus:outline-copper" placeholder="0,00" />
        </label>
        <label className="text-sm font-medium text-ink">
          {t.revenue}
          <input inputMode="decimal" value={revenue} onChange={(e) => setRevenue(e.target.value)} className="mt-1 w-full rounded-field border border-brand/20 px-3 py-2 font-mono text-base focus:outline focus:outline-2 focus:outline-copper" placeholder="0,00" />
        </label>
      </div>
      {ok && (
        <div className="mt-5 rounded-card bg-canvas p-5">
          <p className="font-mono text-xs uppercase tracking-widest text-brand-600">{t.result}</p>
          <p className="mt-1 font-mono text-4xl font-bold text-brand">{factor.toFixed(2).replace(".", ",")}%</p>
          <p className="mt-3 text-[15px] leading-relaxed">{factor >= 28 ? t.anexoIII : t.anexoV}</p>
        </div>
      )}
      <p className="mt-4 text-xs text-muted">{t.note}</p>
    </div>
  );
}
