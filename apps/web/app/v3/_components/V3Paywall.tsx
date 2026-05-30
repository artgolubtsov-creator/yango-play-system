"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import type { Product, ProductVariant } from "@/lib/shopify/types";
import { parseSku } from "@/lib/analytics/sku";
import {
  trackCardClick,
  trackButtonClick,
  type Duration,
  type Tier,
} from "@/lib/analytics/events";
import { Button } from "@/app/_components/yango/Button";
import { V3PeriodTabs } from "./V3PeriodTabs";
import { useLang } from "../_i18n/LangContext";
import "./V3Paywall.css";

type TierKey = "BASIC" | "PREMIUM" | "CRUNCHYROLL";

type TierGroup = {
  key: TierKey;
  name: string;
  tagline: string;
  ctaLabel: string;
  benefits: string[];
  featured?: boolean;
  variants: Partial<Record<Duration, { product: Product; variant: ProductVariant }>>;
};

const PERIODS = [
  { value: "1M" as const, label: "1 month" },
  { value: "6M" as const, label: "6 months" },
  { value: "12M" as const, label: "12 months" },
];

const TIER_TEMPLATES: Array<Omit<TierGroup, "variants">> = [
  {
    key: "BASIC",
    name: "Yango Plus Basic",
    tagline: "Entertainment, music, and rides benefits",
    ctaLabel: "Get Basic",
    benefits: [
      "paywall.basic_b1",
      "paywall.basic_b2",
      "paywall.basic_b3",
      "paywall.basic_b4",
      "paywall.basic_b5",
    ],
  },
  {
    key: "PREMIUM",
    name: "Yango Plus Premium",
    tagline: "More screens, more quality, more benefits",
    featured: true,
    ctaLabel: "Get Premium",
    benefits: [
      "paywall.prem_b1",
      "paywall.prem_b3",
      "paywall.prem_b4",
    ],
  },
  {
    key: "CRUNCHYROLL",
    name: "Yango Plus x Crunchyroll",
    tagline: "Anime access through Yango Play",
    ctaLabel: "Get Crunchyroll Bundle",
    benefits: ["paywall.crun_b1", "paywall.crun_b2"],
  },
];

function groupProducts(products: Product[]): TierGroup[] {
  const groups: TierGroup[] = TIER_TEMPLATES.map((t) => ({ ...t, variants: {} }));
  for (const p of products) {
    const variant = p.variants[0];
    if (!variant) continue;
    const sku = parseSku(variant.sku);
    if (!sku || sku.country !== "AE") continue;
    const target = groups.find((g) => g.key === sku.tier);
    if (!target) continue;
    target.variants[sku.duration] = { product: p, variant };
  }
  return groups;
}

export function V3Paywall({
  products,
  onBuy,
}: {
  products: Product[];
  onBuy: (variantId: string) => Promise<void>;
}) {
  const groups = useMemo(() => groupProducts(products), [products]);
  const [period, setPeriod] = useState<Duration>("12M");
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const { t } = useLang();
  const periodLabels = useMemo(
    () => [
      { value: "1M" as Duration, label: t("paywall.tab_1m") },
      { value: "6M" as Duration, label: t("paywall.tab_6m") },
      { value: "12M" as Duration, label: t("paywall.tab_12m") },
    ],
    [t],
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="plans"
      className="v3-section v3-paywall"
      data-revealed={revealed ? "true" : "false"}
    >
      <div className="v3-shell">
        <div className="v3-paywall-header">
          <h2 className="v3-h2">{t("paywall.title")}</h2>
          <V3PeriodTabs
            items={periodLabels}
            value={period}
            onChange={setPeriod}
            aria-label="Subscription duration"
          />
        </div>

        <div className="v3-paywall-grid">
          {groups.map((g) => (
            <PlanCard key={g.key} group={g} period={period} onBuy={onBuy} />
          ))}
        </div>

        <p className="v3-small v3-paywall-fine">{t("paywall.fine_print")}</p>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path
        d="M2.5 6.5L4.8 8.8L9.5 3.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlanCard({
  group,
  period,
  onBuy,
}: {
  group: TierGroup;
  period: Duration;
  onBuy: (variantId: string) => Promise<void>;
}) {
  const { t } = useLang();
  const entry = group.variants[period];
  const [pending, startTransition] = useTransition();
  const ctaLabelKey =
    group.key === "BASIC"
      ? "paywall.cta_basic"
      : group.key === "PREMIUM"
        ? "paywall.cta_premium"
        : "paywall.cta_crunchyroll";
  const featured = !!group.featured;
  const unavailable = !entry;
  const price = entry?.variant.price;
  const perMonth =
    entry && period !== "1M"
      ? (
          Number.parseFloat(entry.variant.price.amount) /
          Number(period.replace("M", ""))
        )
          .toFixed(1)
          .replace(".0", "")
      : null;

  function handleClick() {
    if (!entry) return;
    trackCardClick({ tier: group.key as Tier, duration: period, country: "AE" });
  }

  function handleBuy() {
    if (!entry) return;
    trackButtonClick(`buy_${group.key.toLowerCase()}_${period.toLowerCase()}`);
    const variantId = entry.variant.id;
    startTransition(async () => {
      await onBuy(variantId);
    });
  }

  return (
    <div
      onClick={handleClick}
      className="v3-plan-card"
      data-featured={featured ? "true" : undefined}
      data-tier={group.key}
    >
      {featured && (
        <span className="v3-plan-card-badge v3-small">{t("paywall.most_popular")}</span>
      )}

      <div className="v3-plan-card-head">
        <span className="v3-plan-card-name text-display-m">
          {group.key === "CRUNCHYROLL" ? (
            <>
              Yango Plus x{" "}
              <img
                src="/brand/crunchyroll-wordmark.svg"
                alt="Crunchyroll"
                className="v3-plan-card-name-logo"
              />
            </>
          ) : (
            group.name
          )}
        </span>
      </div>

      <div className="v3-plan-card-price">
        {unavailable ? (
          <span className="v3-plan-card-price-unavailable v3-body">
            Not in this duration
          </span>
        ) : (
          <>
            <span className="v3-plan-card-price-currency text-display-m">
              {price!.currencyCode}
            </span>
            <span className="v3-plan-card-price-amount text-display-xxl v3-digit-ticker">
              {Number.parseFloat(price!.amount)
                .toLocaleString("en", { maximumFractionDigits: 0 })
                .split("")
                .map((char, i) => (
                  <span
                    key={`${char}-${i}`}
                    className="v3-digit-slot"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    {char}
                  </span>
                ))}
            </span>
          </>
        )}
      </div>
      <p
        key={`${period}-pm`}
        className="v3-plan-card-per-month v3-body-s"
      >
        {perMonth && entry ? (
          <>
            {t("paywall.per_month_prefix")} {price!.currencyCode} {perMonth}{" "}
            {t("paywall.per_month_suffix")}
          </>
        ) : (
          " "
        )}
      </p>

      <ul className="v3-plan-card-benefits">
        {group.benefits.map((b) => (
          <li key={b} className="v3-plan-card-benefit v3-body-s">
            <span className="v3-plan-card-benefit-icon">
              <CheckIcon />
            </span>
            <span>{t(b)}</span>
          </li>
        ))}
      </ul>

      <div
        className="v3-plan-card-cta"
        onClick={(e) => e.stopPropagation()}
        data-theme={featured ? "light" : undefined}
      >
        <Button
          type={featured ? "primary" : "secondary"}
          size={48}
          disabled={unavailable}
          loading={pending}
          onClick={handleBuy}
          style={{ width: "100%" }}
        >
          {unavailable ? t("paywall.unavailable") : t(ctaLabelKey)}
        </Button>
      </div>
    </div>
  );
}
