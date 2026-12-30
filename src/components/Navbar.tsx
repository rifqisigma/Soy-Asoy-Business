import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ModeId, siteConfig } from '../config/site';
import { siteContent } from '../content/siteContent';

interface NavbarProps {
  mode: ModeId;
  onChangeMode: (m: ModeId) => void;
  showFloatingPill: boolean;
  onJumpTo: (href: string) => void;
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  onChangeMode,
  showFloatingPill,
  onJumpTo,
  onOpenQuote,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const modeCfg = siteConfig.modes[mode];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/8 bg-soy-cream/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-8">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onJumpTo('#hero');
            }}
            className="flex items-center gap-2.5 rounded-lg"
          >
            <img
              src={siteConfig.logoImage}
              alt={`Logo ${siteContent.meta.brand}`}
              className="h-8 w-8 object-contain"
            />
            <span className="font-display text-lg font-black tracking-tight text-ink">
              {siteContent.meta.brand}
            </span>
          </a>

          <div className="flex items-center gap-4 sm:gap-6">
            {/* Dropdown Switch Mode */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((o) => !o)}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-soy-cream px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:border-ink/40"
              >
                <span
                  className="h-2 w-2 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: modeCfg.accentHex }}
                />
                <span className="hidden sm:inline">{siteContent.nav.switchModeLabel}:</span>
                <span>{modeCfg.label}</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-48 rounded-2xl border border-ink/12 bg-soy-cream p-1.5 shadow-xl"
                >
                  {(['proteksi', 'pertumbuhan', 'profit'] as ModeId[]).map((mId) => {
                    const cfg = siteConfig.modes[mId];
                    const active = mode === mId;
                    return (
                      <button
                        key={mId}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          onChangeMode(mId);
                          setDropdownOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold transition-colors ${
                          active
                            ? 'bg-ink text-soy-cream'
                            : 'text-ink hover:bg-soy-tan/25'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: cfg.accentHex }}
                        />
                        <span>{cfg.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <nav aria-label="Navigasi utama" className="hidden items-center gap-5 sm:flex">
              {siteContent.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onJumpTo(link.href);
                  }}
                  className="text-xs font-bold tracking-wide text-ink/80 uppercase transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Pil hitam mengambang setelah Hero */}
      <div
        className={`fixed bottom-5 left-1/2 z-40 -translate-x-1/2 transition-all duration-300 ${
          showFloatingPill
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={onOpenQuote}
          className="inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-xs font-bold text-soy-cream shadow-xl transition-transform hover:scale-105 sm:text-sm"
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: modeCfg.softHex }}
          />
          <span>{siteContent.nav.floatingCta}</span>
        </button>
      </div>
    </>
  );
};
