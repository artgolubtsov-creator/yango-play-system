"use client";

import { Button } from "@/app/_components/yango/Button";
import { V3PaymentMarks } from "./V3PaymentMarks";
import { V3HeroPosterMosaic } from "./V3HeroPosterMosaic";
import { useLang } from "../_i18n/LangContext";

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function V3Hero() {
  const { t } = useLang();
  return (
    <section
      className="v3-section relative overflow-hidden"
      style={{ paddingBlock: 0, minHeight: "62svh" }}
    >
      <V3HeroPosterMosaic />

      <div
        className="v3-shell relative z-10 flex flex-col items-center justify-end md:justify-center text-center v3-hero-copy pb-0 md:pb-16"
        style={{ minHeight: "62svh", paddingTop: 128 }}
      >
        <div className="max-w-[820px]">
          <h1
            className="text-display-xxxl"
            style={{ fontSize: "clamp(36px, 6.4vw, 84px)", lineHeight: 0.98 }}
          >
            {t("hero.title_a")}
            <br />
            {t("hero.title_b")}
          </h1>
          <p className="v3-body font-medium mt-4 mx-auto max-w-[56ch]">
            {t("hero.body")}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Button type="plus" size={52} onClick={() => scrollTo("plans")}>
              {t("hero.cta")}
            </Button>
          </div>
          <V3PaymentMarks className="mt-6 justify-center" />
        </div>
      </div>
    </section>
  );
}
