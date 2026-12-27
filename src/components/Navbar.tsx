"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn, theme } from "@/config/theme";
import { AsrLogo } from "./AsrLogo";

const navItems = [
  { label: "Why ASR", href: "#why-asr" },
  { label: "Courses & Fee", href: "#courses" },
  { label: "Mentor", href: "#mentor" },
  { label: "Location", href: "#reviews" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div
        className={cn(
          theme.layout.container,
          "flex items-center justify-between py-3"
        )}
      >
        <a href="#" aria-label="ASR Academy Home">
          <AsrLogo variant="light" size="md" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0E2F3D]/80 transition-colors hover:text-[#2B95D6]"
            >
              {item.label}
            </a>
          ))}
          <span
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400"
            title="Launching soon"
          >
            Mock Papers
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              Soon
            </span>
          </span>
          <a
            href="#inquiry"
            className={cn(theme.buttons.base, theme.buttons.primarySm)}
          >
            Book Free Demo
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#0E2F3D] hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#0E2F3D] hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#inquiry"
              onClick={() => setOpen(false)}
              className={cn(
                theme.buttons.base,
                theme.buttons.primarySm,
                "mt-1 w-full"
              )}
            >
              Book Free Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
