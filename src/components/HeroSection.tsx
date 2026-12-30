import React from 'react';
import { ModeId, siteConfig, VariantId } from '../config/site';
import { siteContent } from '../content/siteContent';

interface HeroSectionProps {
  mode: ModeId;
  onChangeMode: (m: ModeId) => void;
  variant: VariantId;
  onSelectVariant: (v: VariantId) => void;
  onJumpTo: (href: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  mode,
  onChangeMode,
  variant,
  onSelectVariant,
  onJumpTo,
}) => {
  const modeCfg = siteConfig.modes[mode];
  const modeCopy = siteContent.modes[mode];

  return (
    <section
      id="hero"
      className="relative z-20 mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-4 pb-16 pt-[38vh] sm:px-8 lg:justify-center lg:pt-24"
    >
      <div className="max-w-2xl rounded-3xl bg-soy-cream/78 p-5 backdrop-blur-md sm:p-7 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        {/* Baris Kontrol Hero: Mode + Varian Kemasan */}
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          {/* Selektor Mode */}
          <div
            role="radiogroup"
            aria-label="Pilih mode manfaat SOY-ASOY"
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-ink/12 bg-soy-cream/92 p-1 backdrop-blur-md"
          >
            {(['proteksi', 'pertumbuhan', 'profit'] as ModeId[]).map((mId) => {
              const cfg = siteConfig.modes[mId];
              const active = mode === mId;
              return (
                <button
                  key={mId}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onChangeMode(mId)}
                  className={`min-h-[36px] rounded-full px-3 py-1.5 text-[11px] font-extrabold tracking-widest uppercase transition-all duration-300 ${
                    active
                      ? 'text-soy-cream shadow-sm'
                      : 'text-ink/70 hover:text-ink'
                  }`}
                  style={active ? { backgroundColor: cfg.accentHex } : undefined}
                >
                  {cfg.label}
                </button>
              );
            })}
          </div>

          {/* Tombol cepat ganti Botol 1 L / Jerigen 5 L */}
          <div
            role="radiogroup"
            aria-label="Pilih kemasan produk"
            className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-soy-cream/92 p-1 backdrop-blur-md"
          >
            {(['bottle-1l', 'jerrycan-5l'] as VariantId[]).map((vId) => {
              const vCfg = siteConfig.variants[vId];
              const active = variant === vId;
              return (
                <button
                  key={vId}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectVariant(vId)}
                  className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-[11px] font-extrabold tracking-wider uppercase transition-all duration-300 ${
                    active
                      ? 'bg-ink text-soy-cream shadow-sm'
                      : 'text-forest hover:bg-forest/10'
                  }`}
                >
                  {vCfg.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Headline raksasa tebal + titik berwarna */}
        <h1
          data-gsap-reveal
          className="headline-tight text-[2.35rem] text-ink sm:text-6xl lg:text-[4.5rem]"
        >
          {modeCopy.headline}
          <span
            className="transition-colors duration-500"
            style={{ color: modeCfg.accentHex }}
          >
            .
          </span>
        </h1>

        <p
          data-gsap-reveal
          className="mt-4 max-w-xl text-sm font-medium leading-relaxed text-roasted-soy sm:mt-5 sm:text-lg"
        >
          {modeCopy.subtitle}
        </p>

        <p
          className="mt-3 inline-block rounded-lg px-3 py-1.5 text-xs font-bold transition-colors duration-500"
          style={{
            backgroundColor: `${modeCfg.accentHex}18`,
            color: modeCfg.accentHex,
          }}
        >
          {modeCopy.benefit}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-8">
          <a
            href="#bab-produk"
            onClick={(e) => {
              e.preventDefault();
              onJumpTo('#bab-produk');
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-soy-cream shadow-lg transition-transform hover:-translate-y-0.5"
          >
            {siteContent.hero.primaryCta}
          </a>

          <span className="kicker-caps text-roasted-soy">
            {siteContent.hero.availabilityNote}
          </span>
        </div>
      </div>
    </section>
  );
};
