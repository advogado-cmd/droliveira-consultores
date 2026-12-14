// Marca Dr Oliveira Consultores Associados: grade analitica 4x4 com quadrante ativo em cobre.
// Vetorial e inline: sem imagem externa, sem risco de logo invisivel ou quebrado.
export default function BrandLogo({ variant = "light", className = "h-10 w-auto" }: { variant?: "light" | "dark"; className?: string }) {
  const block = variant === "light" ? "#0B3D38" : "#E6F2F0";
  const grid = variant === "light" ? "#FFFFFF" : "#0B3D38";
  const word = variant === "light" ? "#141D24" : "#FFFFFF";
  const sub = variant === "light" ? "#13635A" : "#C86D3B";
  return (
    <svg viewBox="0 0 352 64" className={className} role="img" aria-label="Dr Oliveira Consultores Associados">
      <rect x="0" y="6" width="52" height="52" rx="12" fill={block} />
      <g fill={grid} opacity="0.9">
        <rect x="10" y="16" width="9" height="9" rx="2" />
        <rect x="22" y="16" width="9" height="9" rx="2" />
        <rect x="34" y="16" width="9" height="9" rx="2" />
        <rect x="10" y="28" width="9" height="9" rx="2" />
        <rect x="34" y="28" width="9" height="9" rx="2" />
        <rect x="10" y="40" width="9" height="9" rx="2" />
        <rect x="22" y="40" width="9" height="9" rx="2" />
        <rect x="34" y="40" width="9" height="9" rx="2" />
      </g>
      <rect x="22" y="28" width="9" height="9" rx="2" fill="#C86D3B" />
      <text x="66" y="32" fill={word} fontFamily="var(--font-display), 'Plus Jakarta Sans', system-ui, sans-serif" fontSize="22" fontWeight="700" letterSpacing="-0.4">DR. OLIVEIRA</text>
      <text x="67" y="48" fill={sub} fontFamily="var(--font-mono), ui-monospace, monospace" fontSize="8.6" fontWeight="500" letterSpacing="1.15">CONSULTORES ASSOCIADOS · HEALTHCARE ANALYTICS</text>
    </svg>
  );
}
