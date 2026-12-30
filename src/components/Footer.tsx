import React from 'react';
import { ModeId, siteConfig } from '../config/site';
import { siteContent } from '../content/siteContent';

interface FooterProps {
  onChangeMode: (m: ModeId) => void;
  onJumpTo: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onChangeMode, onJumpTo }) => {
  return (
    <footer className="relative z-20 bg-ink px-4 pb-24 pt-20 text-soy-cream sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Logo raksasa krem */}
        <div className="border-b border-soy-cream/15 pb-12">
          <p className="headline-tight text-[clamp(3.2rem,12vw,9rem)] text-soy-cream">
            {siteContent.meta.brand}
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="kicker-caps text-soy-gold">
              {siteContent.footer.modeHeading}
            </p>
            <ul className="mt-4 space-y-2.5">
              {(['proteksi', 'pertumbuhan', 'profit'] as ModeId[]).map((mId) => (
                <li key={mId}>
                  <button
                    type="button"
                    onClick={() => {
                      onChangeMode(mId);
                      onJumpTo('#hero');
                    }}
                    className="text-sm font-semibold text-soy-cream/80 transition-colors hover:text-lime"
                  >
                    {siteConfig.modes[mId].label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="kicker-caps text-soy-gold">
              {siteContent.footer.exploreHeading}
            </p>
            <ul className="mt-4 space-y-2.5">
              {siteContent.footer.exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onJumpTo(link.href);
                    }}
                    className="text-sm font-semibold text-soy-cream/80 transition-colors hover:text-lime"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between text-xs leading-relaxed text-soy-cream/70">
            <p>{siteContent.footer.note}</p>
            <p className="mt-6 font-semibold text-soy-cream/90">
              {siteContent.footer.copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
