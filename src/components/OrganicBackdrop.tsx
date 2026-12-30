import React from 'react';
import { ModeId, siteConfig } from '../config/site';

interface OrganicBackdropProps {
  mode: ModeId;
  activeChapterId: string;
}

/**
 * Latar lengkung SVG organik di belakang produk + lapisan kedelai buram (pseudo-DOF).
 */
export const OrganicBackdrop: React.FC<OrganicBackdropProps> = ({
  mode,
  activeChapterId,
}) => {
  const modeCfg = siteConfig.modes[mode];
  const isDarkMacro = activeChapterId === 'bab-formula';
  const isManifesto = activeChapterId === 'bab-manifesto';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Lengkung Organik Besar */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="h-full w-full transition-opacity duration-500"
        style={{ opacity: isDarkMacro || isManifesto ? 0.14 : 0.85 }}
      >
        <path
          d="M920 -80 C1220 -40, 1490 180, 1460 520 C1430 820, 1140 980, 820 890 C540 810, 490 480, 620 220 C710 40, 790 -95, 920 -80 Z"
          fill={modeCfg.archHex}
          style={{ transition: 'fill 600ms ease' }}
        />
        <path
          d="M-120 520 C80 420, 320 490, 410 690 C490 860, 260 980, -80 940 Z"
          fill={modeCfg.softHex}
          fillOpacity="0.16"
          style={{ transition: 'fill 600ms ease' }}
        />
      </svg>

      {/* Kedelai Buram Foreground (Depth-of-Field SVG) di Hero */}
      {activeChapterId === 'hero' && (
        <svg
          viewBox="0 0 1440 900"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <defs>
            <filter id="soyBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
          </defs>
          <ellipse
            cx="1280"
            cy="190"
            rx="46"
            ry="34"
            transform="rotate(-24 1280 190)"
            fill="#C9A877"
            filter="url(#soyBlur)"
          />
          <ellipse
            cx="780"
            cy="760"
            rx="54"
            ry="38"
            transform="rotate(18 780 760)"
            fill="#B8935F"
            filter="url(#soyBlur)"
          />
          <ellipse
            cx="1340"
            cy="720"
            rx="38"
            ry="28"
            transform="rotate(35 1340 720)"
            fill="#C9A877"
            filter="url(#soyBlur)"
          />
        </svg>
      )}
    </div>
  );
};
