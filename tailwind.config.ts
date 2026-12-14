import type { Config } from "tailwindcss";

// Sistema de design Dr Oliveira Consultores Associados: Corporate Analytics & Management.
// Esmeralda corporativo + grafite tecnico + cobre analitico. Nenhum token herdado de banca juridica.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.5rem", screens: { "2xl": "1200px" } },
    extend: {
      colors: {
        brand: { DEFAULT: "#0B3D38", 900: "#072B27", 800: "#0B3D38", 600: "#13635A", 100: "#E6F2F0" },
        graphite: { DEFAULT: "#16202A", 950: "#111921", 900: "#16202A", 800: "#22303D" },
        copper: { DEFAULT: "#C86D3B", 500: "#C86D3B", 600: "#AC582B", 100: "#FBF0E9" },
        canvas: "#F4F7F6",
        surface: "#FFFFFF",
        line: "#D6E1DF",
        ink: "#141D24",
        muted: "#516370",
        success: "#157A5E",
        danger: "#C0392B",
      },
      fontFamily: {
        display: ["var(--font-display)", "Segoe UI", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: { display: "-0.02em" },
      borderRadius: { field: "6px", DEFAULT: "8px", card: "12px" },
      maxWidth: { prose: "72ch" },
    },
  },
  plugins: [],
};
export default config;
