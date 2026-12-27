import { clsx, type ClassValue } from "clsx";

/**
 * Classname helper powered by clsx.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Central Material-inspired theme configuration for ASR Academy.
 */
export const theme = {
  colors: {
    navy: "#0E2F3D",
    navyDark: "#09202A",
    blue: "#2B95D6",
    blueDark: "#1E78B0",
    blueLight: "#7CC4F0",
    crimson: "#9E1F3F",
    cream: "#F8F7F4",
    surface: "#FFFFFF",
    whatsapp: "#25D366",
    whatsappDark: "#1EBE5D",
  },
  layout: {
    container: "mx-auto max-w-6xl px-4 sm:px-6",
    section: "py-16 sm:py-20",
  },
  surfaces: {
    dark: "bg-[#0E2F3D] text-white",
    footer: "bg-[#09202A] text-slate-300",
    cream: "bg-[#F8F7F4]",
    white: "bg-white",
    card: "rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-md",
    cardFeatured:
      "rounded-2xl border border-[#2B95D6]/50 bg-[#F8FBFE] shadow-sm transition hover:shadow-md",
    heroGlassCard:
      "rounded-3xl border border-white/20 bg-[#0E2F3D]/55 p-6 shadow-2xl backdrop-blur-md",
  },
  typography: {
    eyebrow: "text-xs font-bold uppercase tracking-[0.16em]",
    h1: "font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]",
    h2: "font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl",
    h3: "font-display text-xl font-bold text-[#0E2F3D]",
    body: "text-sm leading-relaxed text-slate-600",
  },
  buttons: {
    base: "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition",
    primary:
      "bg-[#2B95D6] px-6 py-3 text-white shadow-md hover:bg-[#1E78B0]",
    primarySm:
      "bg-[#2B95D6] px-5 py-2.5 text-white shadow-sm hover:bg-[#1E78B0]",
    whatsapp:
      "bg-[#25D366] px-6 py-3 text-white shadow-md hover:bg-[#1EBE5D]",
    outlineNavy:
      "border border-[#0E2F3D]/20 px-5 py-2.5 text-[#0E2F3D] hover:bg-[#0E2F3D] hover:text-white",
    dark: "bg-[#0E2F3D] px-5 py-2.5 text-white hover:bg-[#18485C]",
  },
  badges: {
    heroGlass:
      "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md",
    heroCrimson:
      "inline-flex items-center rounded-full bg-[#9E1F3F] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm",
    navy: "rounded-full bg-[#0E2F3D] px-3.5 py-1.5 text-xs font-semibold text-white",
    blueSoft:
      "rounded-full bg-[#2B95D6]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1E78B0]",
    crimsonSoft:
      "rounded-full bg-[#9E1F3F]/10 px-3.5 py-1.5 text-xs font-semibold text-[#9E1F3F]",
  },
  inputs: {
    label:
      "block text-xs font-semibold uppercase tracking-wide text-slate-600",
    field:
      "mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0E2F3D] outline-none transition focus:border-[#2B95D6] focus:ring-2 focus:ring-[#2B95D6]/20",
  },
} as const;
