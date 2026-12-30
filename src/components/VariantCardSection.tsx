import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { siteConfig, VariantId } from '../config/site';
import { siteContent } from '../content/siteContent';

interface VariantCardSectionProps {
  variant: VariantId;
  onSelectVariant: (v: VariantId) => void;
  quantity: number;
  onChangeQuantity: (q: number) => void;
  onOpenQuote: () => void;
}

export const VariantCardSection: React.FC<VariantCardSectionProps> = ({
  variant,
  onSelectVariant,
  quantity,
  onChangeQuantity,
  onOpenQuote,
}) => {
  const activeCfg = siteConfig.variants[variant];

  return (
    <section
      id={siteContent.chapter05.id}
      className="relative z-20 mx-auto flex min-h-screen max-w-7xl items-end px-4 pb-16 pt-[36vh] sm:px-8 lg:items-center lg:py-24"
    >
      <div className="grid w-full items-center gap-8 lg:grid-cols-12">
        {/* Produk berada di kiri pada bab ini */}
        <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />

        {/* Kartu putih bulat di kanan */}
        <div
          data-gsap-reveal
          className="rounded-[2rem] border border-ink/10 bg-[#FCF9F2] p-6 shadow-2xl sm:p-10 lg:col-span-6"
        >
          <p className="kicker-caps text-forest">{siteContent.chapter05.kicker}</p>
          <h2 className="headline-tight mt-2 text-3xl text-ink sm:text-4xl">
            {siteContent.chapter05.title}
          </h2>

          {/* Tab Varian 1 L & 5 L */}
          <div
            role="tablist"
            aria-label="Tab varian kemasan"
            className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-soy-cream p-1.5"
          >
            {(['bottle-1l', 'jerrycan-5l'] as VariantId[]).map((vId) => {
              const cfg = siteConfig.variants[vId];
              const active = variant === vId;
              return (
                <button
                  key={vId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectVariant(vId)}
                  className={`rounded-xl py-3 text-sm font-extrabold transition-all ${
                    active
                      ? 'bg-ink text-soy-cream shadow-sm'
                      : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  {cfg.shortLabel} — {cfg.label}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-roasted-soy">
            {activeCfg.recommendedFor}
          </p>

          {/* Harga rencana (dikontrol flag showPrice) + Stepper */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-ink/10 py-5">
            {siteConfig.showPrice ? (
              <div>
                <p className="kicker-caps text-roasted-soy">
                  {siteContent.chapter05.priceLabel}
                </p>
                <p className="font-display mt-1 text-3xl font-black text-forest">
                  {activeCfg.plannedPriceFormatted}
                  <span className="ml-1.5 text-xs font-semibold text-roasted-soy">
                    / {activeCfg.unitLabel}
                  </span>
                </p>
                <p className="mt-1 text-[11px] text-roasted-soy">
                  {siteContent.chapter05.priceDisclaimer}
                </p>
              </div>
            ) : (
              <div>
                <p className="font-display text-xl font-extrabold text-forest">
                  {activeCfg.label}
                </p>
                <p className="text-xs text-roasted-soy">Penawaran harga via WhatsApp B2B</p>
              </div>
            )}

            <div className="inline-flex items-center rounded-full border border-ink/15 bg-soy-cream p-1">
              <button
                type="button"
                aria-label="Kurangi jumlah"
                onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
                className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/10"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="font-display min-w-[2.75rem] text-center text-lg font-black tabular-nums text-ink"
              >
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Tambah jumlah"
                onClick={() => onChangeQuantity(quantity + 1)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/10"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Spesifikasi Target Pengembangan */}
          <div className="mt-5">
            <p className="kicker-caps text-forest">
              {siteContent.chapter05.specsTitle}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {siteContent.chapter05.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl bg-soy-cream/80 p-3"
                >
                  <p className="text-[11px] font-semibold text-roasted-soy">
                    {spec.label}
                  </p>
                  <p className="font-display mt-0.5 text-base font-black text-forest">
                    {spec.value}
                  </p>
                  <p className="text-[10px] font-bold text-leaf">{spec.tag}</p>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-roasted-soy">
              {siteContent.chapter05.specsDisclaimer}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenQuote}
            className="mt-6 w-full rounded-full bg-forest py-4 text-sm font-bold text-soy-cream shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-leaf"
          >
            {siteContent.chapter05.ctaButton}
          </button>
        </div>
      </div>
    </section>
  );
};
