import React from 'react';
import { siteConfig } from '../config/site';
import { siteContent } from '../content/siteContent';

const PartnerSvgIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'seed-producer':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#0F6B2C" fillOpacity="0.12" />
          <path
            d="M14 25 C14 15, 22 11, 27 11 C27 19, 22 26, 14 25 Z"
            fill="#4CA81F"
          />
          <path d="M14 25 L11 30" stroke="#0F6B2C" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'distributor':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#0F6B2C" fillOpacity="0.12" />
          <rect x="11" y="13" width="18" height="14" rx="3" fill="none" stroke="#0F6B2C" strokeWidth="2.4" />
          <path d="M11 18 H29" stroke="#4CA81F" strokeWidth="2.4" />
        </svg>
      );
    case 'farmer-group':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#0F6B2C" fillOpacity="0.12" />
          <circle cx="15" cy="16" r="3.5" fill="#0F6B2C" />
          <circle cx="25" cy="16" r="3.5" fill="#4CA81F" />
          <path d="M10 27 C10 22, 20 22, 20 27" fill="none" stroke="#0F6B2C" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M20 27 C20 22, 30 22, 30 27" fill="none" stroke="#4CA81F" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle cx="20" cy="20" r="18" fill="#0F6B2C" fillOpacity="0.12" />
          <path
            d="M10 22 Q15 17 20 22 T30 22"
            fill="none"
            stroke="#0F6B2C"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M10 27 Q15 22 20 27 T30 27"
            fill="none"
            stroke="#4CA81F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

export const PartnershipAndManifesto: React.FC = () => {
  return (
    <>
      {/* KEMITRAAN */}
      <section
        id={siteContent.partnership.id}
        className="relative z-20 border-t border-ink/8 bg-soy-cream py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div data-gsap-reveal className="max-w-2xl">
            <p className="kicker-caps text-forest">
              {siteContent.partnership.kicker}
            </p>
            <h2 className="headline-tight mt-2 text-3xl text-ink sm:text-5xl">
              {siteContent.partnership.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-roasted-soy sm:text-base">
              {siteContent.partnership.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteContent.partnership.partners.map((partner) => (
              <div
                key={partner.id}
                data-gsap-reveal
                className="rounded-3xl border border-ink/10 bg-[#FAF6EC] p-6 transition-transform duration-200 hover:-translate-y-1"
              >
                <PartnerSvgIcon id={partner.id} />
                <h3 className="font-display mt-4 text-xl font-extrabold text-forest">
                  {partner.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-roasted-soy">
                  {partner.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO LAYAR PENUH */}
      <section
        id={siteContent.manifesto.id}
        className="relative z-20 flex min-h-screen flex-col justify-between bg-forest px-4 py-24 text-soy-cream sm:px-8"
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <img
            src={siteConfig.logoImage}
            alt={`Logo ${siteContent.meta.brand}`}
            className="h-20 w-20 rounded-2xl bg-soy-cream p-2 object-contain sm:h-24 sm:w-24"
          />

          {/* Toggle dekoratif */}
          <div
            aria-hidden="true"
            className="inline-flex items-center gap-2 rounded-full border border-lime/35 bg-soy-cream/10 px-4 py-2"
          >
            <span className="h-3 w-3 rounded-full bg-lime" />
            <span className="kicker-caps text-soy-cream">SOY-ASOY · 2026</span>
          </div>
        </div>

        <div data-gsap-reveal className="mx-auto my-12 w-full max-w-7xl">
          <h2 className="headline-tight text-4xl text-soy-cream sm:text-7xl lg:text-[6.2rem]">
            {siteContent.manifesto.title}
          </h2>
        </div>

        <div className="mx-auto grid w-full max-w-7xl gap-8 border-t border-soy-cream/20 pt-10 md:grid-cols-3">
          {siteContent.manifesto.columns.map((col) => (
            <div key={col.kicker}>
              <p className="kicker-caps text-soy-gold">{col.kicker}</p>
              <p className="mt-3 text-sm leading-relaxed text-soy-cream/90 sm:text-base">
                {col.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};
