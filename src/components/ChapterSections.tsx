import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { VariantId } from '../config/site';
import { siteContent } from '../content/siteContent';

interface ChapterSectionsProps {
  variant: VariantId;
  activeSpecIndex: number;
  activeHotspotId: string | null;
  onSelectHotspot: (id: string | null) => void;
}

export const ChapterSections: React.FC<ChapterSectionsProps> = ({
  variant,
  activeSpecIndex,
  activeHotspotId,
  onSelectHotspot,
}) => {
  const [ringAngle, setRingAngle] = useState(0);

  const visibleHotspots = siteContent.chapter04.hotspots.filter((h) =>
    h.id === 'handle' ? variant === 'jerrycan-5l' : true
  );
  const selectedHotspot =
    visibleHotspots.find((h) => h.id === activeHotspotId) ?? null;

  return (
    <>
      {/* 02 — PRODUK */}
      <section
        id={siteContent.chapter02.id}
        className="relative z-20 mx-auto flex min-h-screen max-w-7xl items-end px-4 pb-16 pt-[36vh] sm:px-8 lg:items-center lg:py-24"
      >
        <div className="grid w-full items-center gap-8 lg:grid-cols-12">
          <div className="hidden lg:col-span-6 lg:block" aria-hidden="true" />
          <div
            data-gsap-reveal
            className="rounded-3xl bg-soy-cream/88 p-5 backdrop-blur-md sm:p-8 lg:col-span-6"
          >
            <p className="kicker-caps text-forest">{siteContent.chapter02.kicker}</p>
            <h2 className="headline-tight mt-2 text-3xl text-ink sm:text-5xl">
              {siteContent.chapter02.title}
            </h2>

            <div className="mt-8 space-y-4">
              {siteContent.chapter02.specs.map((spec, idx) => {
                const lit = activeSpecIndex === idx;
                return (
                  <div
                    key={spec.label}
                    className={`rounded-2xl border p-5 transition-all duration-300 ${
                      lit
                        ? 'border-forest bg-soy-cream shadow-md'
                        : 'border-ink/10 bg-soy-cream/55 opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="kicker-caps text-roasted-soy">
                        {spec.label}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          lit ? 'bg-leaf' : 'bg-ink/20'
                        }`}
                      />
                    </div>
                    <p className="font-display mt-1 text-xl font-extrabold text-forest">
                      {spec.value}
                    </p>
                    <p className="mt-1 text-sm text-roasted-soy">{spec.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 03 — ISI FORMULA (Transisi tirai ke adegan gelap makro) */}
      <section
        id={siteContent.chapter03.id}
        className="relative z-20 min-h-screen bg-ink/92 py-24 text-soy-cream transition-colors duration-700"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-gsap-reveal className="max-w-2xl">
            <p className="kicker-caps text-lime">{siteContent.chapter03.kicker}</p>
            <h2 className="headline-tight mt-2 text-3xl text-soy-cream sm:text-6xl">
              {siteContent.chapter03.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-soy-cream/80 sm:text-base">
              {siteContent.chapter03.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3 sm:mt-14 sm:gap-6">
            {siteContent.chapter03.cards.map((card, i) => (
              <article
                key={card.name}
                data-gsap-reveal
                className="rounded-3xl border border-soy-cream/15 bg-soy-cream/8 p-6 backdrop-blur-md sm:p-7"
              >
                <span className="kicker-caps text-soy-gold">0{i + 1} · {card.role}</span>
                <h3 className="font-display mt-3 text-2xl font-extrabold text-soy-cream">
                  {card.name}
                </h3>
                <p className="mt-1 text-xs font-semibold italic text-lime">
                  {card.source}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-soy-cream/80">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ADEGAN STUDIO */}
      <section
        id={siteContent.studioScene.id}
        className="relative z-20 mx-auto flex min-h-[85vh] max-w-7xl items-end px-4 pb-16 pt-[34vh] sm:px-8 lg:items-center lg:py-24"
      >
        <div
          data-gsap-reveal
          className="max-w-xl rounded-3xl bg-soy-cream/88 p-6 backdrop-blur-md sm:p-8"
        >
          <p className="kicker-caps text-leaf">{siteContent.studioScene.kicker}</p>
          <h2 className="headline-tight mt-2 text-3xl text-ink sm:text-6xl">
            {siteContent.studioScene.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-roasted-soy sm:text-base">
            {siteContent.studioScene.subtitle}
          </p>
        </div>
      </section>

      {/* 04 — LIHAT LEBIH DEKAT (Turntable + Hotspot SVG) */}
      <section
        id={siteContent.chapter04.id}
        className="relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-4 py-24 sm:px-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker-caps text-forest">{siteContent.chapter04.kicker}</p>
            <h2 className="headline-tight mt-2 text-4xl text-ink sm:text-6xl">
              {siteContent.chapter04.title}
            </h2>
          </div>

          {/* Hotspot SVG Buttons */}
          <div className="flex flex-wrap gap-2">
            {visibleHotspots.map((spot) => {
              const active = activeHotspotId === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectHotspot(active ? null : spot.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                    active
                      ? 'border-forest bg-forest text-soy-cream shadow-md'
                      : 'border-ink/20 bg-soy-cream/90 text-ink hover:border-forest'
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <circle
                      cx="7"
                      cy="7"
                      r="5.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="7" cy="7" r="2.2" fill="currentColor" />
                  </svg>
                  <span>{spot.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Kartu info hotspot aktif */}
        {selectedHotspot && (
          <div className="pointer-events-auto relative mt-6 max-w-sm rounded-2xl border border-forest/20 bg-soy-cream/95 p-5 shadow-xl backdrop-blur-md">
            <button
              type="button"
              aria-label="Tutup detail hotspot"
              onClick={() => onSelectHotspot(null)}
              className="absolute right-3 top-3 rounded-full p-1 text-roasted-soy hover:bg-ink/5"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="kicker-caps text-leaf">Detail Kemasan</p>
            <h3 className="font-display mt-1 text-lg font-extrabold text-forest">
              {selectedHotspot.label}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-roasted-soy">
              {selectedHotspot.description}
            </p>
          </div>
        )}

        {/* Cincin Turntable Tick SVG + Petunjuk Seret */}
        <div className="mt-auto flex flex-col items-center pt-12">
          <div className="pointer-events-none relative flex h-24 w-72 items-center justify-center overflow-hidden sm:w-96">
            <svg
              viewBox="0 0 360 90"
              className="h-full w-full text-ink/35 transition-transform duration-300"
              style={{ transform: `rotate(${ringAngle}deg)` }}
              aria-hidden="true"
            >
              <ellipse
                cx="180"
                cy="45"
                rx="160"
                ry="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 8"
              />
            </svg>
          </div>

          <div className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-ink/15 bg-soy-cream/92 px-5 py-2.5 text-xs font-bold text-ink shadow-sm backdrop-blur-md">
            <button
              type="button"
              aria-label="Putar kiri"
              onClick={() => setRingAngle((a) => a - 15)}
              className="rounded-full p-1 hover:bg-ink/10"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="kicker-caps">{siteContent.chapter04.dragHint}</span>
            <button
              type="button"
              aria-label="Putar kanan"
              onClick={() => setRingAngle((a) => a + 15)}
              className="rounded-full p-1 hover:bg-ink/10"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
