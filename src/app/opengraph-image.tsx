import { ImageResponse } from "next/og";
export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#16202A", color: "#EFEBE6", padding: 72, fontFamily: "serif", borderBottom: "14px solid #C86D3B" }}>
        <div style={{ fontSize: 24, letterSpacing: 6, color: "#C86D3B" }}>DR.OLIVEIRA · CONSULTORES ASSOCIADOS</div>
        <div style={{ fontSize: 52, lineHeight: 1.15, maxWidth: 1000 }}>A margem não cai por acaso. Ela vaza em pontos que ninguém mediu.</div>
        <div style={{ fontSize: 26, color: "#E6F2F0" }}>Auditoria e Inteligência Competitiva em Saúde · droliveiraconsultores.com.br</div>
      </div>
    ),
    size
  );
}
