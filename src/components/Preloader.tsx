import React, { useEffect, useState } from 'react';
import { siteConfig } from '../config/site';
import { siteContent } from '../content/siteContent';

interface PreloaderProps {
  progress: number;
  isReady: boolean;
  reducedMotion: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({
  progress,
  isReady,
  reducedMotion,
}) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!isReady) return;
    const delay = reducedMotion ? 80 : 420;
    const timer = window.setTimeout(() => setHidden(true), delay);
    return () => window.clearTimeout(timer);
  }, [isReady, reducedMotion]);

  if (hidden) return null;

  const displayPercent = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={siteContent.meta.preloaderLabel}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-soy-cream px-6 text-ink transition-opacity duration-500 ${
        isReady ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-soy-tan/20 p-3 ring-1 ring-forest/10">
          <img
            src={siteConfig.logoImage}
            alt={`Logo ${siteContent.meta.brand}`}
            className="h-full w-full object-contain"
          />
        </div>

        <div className="text-center">
          <p className="headline-tight text-3xl text-forest">
            {siteContent.meta.brand}
          </p>
          <p className="kicker-caps mt-2 text-roasted-soy">
            {siteContent.meta.preloaderLabel}
          </p>
        </div>

        <div className="w-60 max-w-full">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-roasted-soy">
            <span>Memuat panggung 3D</span>
            <span className="font-display text-lg font-black tabular-nums text-forest">
              {displayPercent}%
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-soy-tan/35">
            <div
              className="h-full rounded-full bg-forest transition-all duration-150 ease-out"
              style={{ width: `${displayPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
