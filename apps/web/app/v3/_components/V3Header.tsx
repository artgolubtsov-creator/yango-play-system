"use client";

import "./V3Header.css";
import { useEffect, useState } from "react";
import { Logo } from "@/app/_components/yango/Logo";
import { Button } from "@/app/_components/yango/Button";
import { LanguageSwitcher } from "@/app/_components/yango/LanguageSwitcher";
import { useLang } from "../_i18n/LangContext";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const NAV = [
  { id: "plans", key: "header.nav_plans" },
  { id: "how", key: "header.nav_how" },
  { id: "faq", key: "header.nav_faq" },
];

export function V3Header() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="v3-header" data-scrolled={scrolled ? "true" : "false"}>
      <div aria-hidden className="v3-header-blur">
        <span data-stage="1" />
        <span data-stage="2" />
        <span data-stage="3" />
        <span data-stage="4" />
      </div>
      <div aria-hidden className="v3-header-tint" />
      <div className="v3-shell relative h-[68px] flex items-center justify-between gap-8">
        <Logo size="desktop" />

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((it) => (
            <button
              key={it.id}
              onClick={() => scrollTo(it.id)}
              className="press-feedback px-3 py-2 text-[14px] font-medium text-[var(--color-fill-2)] hover:text-[var(--color-fill-1)] transition-colors"
              style={{ transitionDuration: "200ms" }}
            >
              {t(it.key)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher value={lang} onChange={setLang} size="desktop" />
          <div className="hidden md:flex items-center">
            <Button type="plus" size={40} onClick={() => scrollTo("plans")}>
              {t("header.cta")}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
