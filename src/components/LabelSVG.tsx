import React from 'react';
import { ModeId, siteConfig, VariantId } from '../config/site';

interface LabelSVGProps {
  variant: VariantId;
  mode?: ModeId;
  className?: string;
}

/**
 * Komponen SVG label produk tajam (digunakan untuk referensi visual maupun rasterisasi tekstur 3D).
 */
export const LabelSVG: React.FC<LabelSVGProps> = ({
  variant,
  mode = 'proteksi',
  className = '',
}) => {
  const modeCfg = siteConfig.modes[mode];
  const badgeText = variant === 'bottle-1l' ? '1 L' : '5 L';

  return (
    <svg
      viewBox="0 0 800 1000"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Label kemasan SOY-ASOY ${badgeText}`}
    >
      <defs>
        <linearGradient id="labelBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAF6EC" />
          <stop offset="100%" stopColor="#F5EEDF" />
        </linearGradient>
      </defs>

      <rect width="800" height="1000" rx="28" fill="url(#labelBg)" />

      {/* Aksen garis atas */}
      <rect x="0" y="0" width="800" height="22" fill={modeCfg.accentHex} />

      {/* Badge Volume 1 L / 5 L */}
      <rect x="610" y="54" width="130" height="58" rx="29" fill={modeCfg.accentHex} />
      <text
        x="675"
        y="94"
        textAnchor="middle"
        fill="#F5EEDF"
        fontFamily="Inter Tight, sans-serif"
        fontWeight="900"
        fontSize="32"
      >
        {badgeText}
      </text>

      {/* Logo Polong Kedelai */}
      <image
        href={siteConfig.logoImage}
        x="280"
        y="78"
        width="240"
        height="200"
        preserveAspectRatio="xMidYMid meet"
      />

      {/* Brand & Judul */}
      <text
        x="400"
        y="330"
        textAnchor="middle"
        fill="#0F6B2C"
        fontFamily="Inter Tight, sans-serif"
        fontWeight="900"
        fontSize="74"
        letterSpacing="-2"
      >
        SOY-ASOY
      </text>
      <text
        x="400"
        y="386"
        textAnchor="middle"
        fill="#14110F"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fontSize="32"
      >
        Seed Coating Kedelai
      </text>
      <text
        x="400"
        y="428"
        textAnchor="middle"
        fill="#5B3F26"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="600"
        fontSize="24"
      >
        Berbasis Alginat Rumput Laut
      </text>

      {/* Garis pemisah */}
      <line x1="90" y1="474" x2="710" y2="474" stroke="#0F6B2C" strokeOpacity="0.18" strokeWidth="3" />

      {/* Tiga Ikon Bulat: Proteksi, Pertumbuhan, Profit */}
      <g transform="translate(155, 585)">
        <circle cx="0" cy="0" r="56" fill="#0F6B2C" fillOpacity="0.1" stroke={modeCfg.accentHex} strokeWidth="4" />
        {/* Ikon Perisai + Daun */}
        <path
          d="M0 -30 L24 -20 V2 C24 18 12 30 0 35 C-12 30 -24 18 -24 2 V-20 Z"
          fill="none"
          stroke="#0F6B2C"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path d="M-8 10 C-8 -6 4 -12 12 -12 C12 2 4 12 -8 10 Z" fill="#4CA81F" />
        <text x="0" y="88" textAnchor="middle" fill="#14110F" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="22">
          Proteksi
        </text>
      </g>

      <line x1="278" y1="535" x2="278" y2="675" stroke="#0F6B2C" strokeOpacity="0.15" strokeWidth="2.5" />

      <g transform="translate(400, 585)">
        <circle cx="0" cy="0" r="56" fill="#4CA81F" fillOpacity="0.12" stroke={modeCfg.softHex} strokeWidth="4" />
        {/* Ikon Tunas + Grafik */}
        <path d="M-24 18 L-6 2 L8 10 L24 -14" fill="none" stroke="#0F6B2C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 -14 H24 V-4" fill="none" stroke="#0F6B2C" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0 24 V-4 C0 -18 12 -24 18 -24 C18 -10 10 0 0 -2" fill="#4CA81F" />
        <text x="0" y="88" textAnchor="middle" fill="#14110F" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="22">
          Pertumbuhan
        </text>
      </g>

      <line x1="522" y1="535" x2="522" y2="675" stroke="#0F6B2C" strokeOpacity="0.15" strokeWidth="2.5" />

      <g transform="translate(645, 585)">
        <circle cx="0" cy="0" r="56" fill="#E5C547" fillOpacity="0.24" stroke="#E5C547" strokeWidth="4" />
        {/* Ikon Koin */}
        <circle cx="0" cy="0" r="26" fill="#E5C547" stroke="#5B3F26" strokeWidth="4" />
        <text x="0" y="9" textAnchor="middle" fill="#5B3F26" fontFamily="Inter Tight, sans-serif" fontWeight="900" fontSize="24">
          Rp
        </text>
        <text x="0" y="88" textAnchor="middle" fill="#14110F" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="22">
          Profit
        </text>
      </g>

      {/* Kode Batch / QR Mini */}
      <g transform="translate(64, 728)">
        <rect width="74" height="74" rx="10" fill="#FFFFFF" stroke="#0F6B2C" strokeWidth="2.5" />
        <rect x="10" y="10" width="20" height="20" fill="#14110F" />
        <rect x="44" y="10" width="20" height="20" fill="#14110F" />
        <rect x="10" y="44" width="20" height="20" fill="#14110F" />
        <rect x="38" y="38" width="12" height="12" fill="#0F6B2C" />
        <rect x="54" y="52" width="10" height="12" fill="#14110F" />
        <text x="90" y="30" fill="#5B3F26" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700" fontSize="18">
          BATCH: SA-2026-DEV
        </text>
        <text x="90" y="56" fill="#0F6B2C" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600" fontSize="16">
          Alginat 0,20% · PVP 1,80% · B. japonicum
        </text>
      </g>

      {/* Gelombang Hijau di Bawah */}
      <path
        d="M0 870 C180 810, 360 925, 560 855 C670 815, 750 845, 800 865 V1000 H0 Z"
        fill="#9BCB3B"
        fillOpacity="0.65"
      />
      <path
        d="M0 905 C210 850, 420 950, 640 885 C720 862, 770 880, 800 895 V1000 H0 Z"
        fill="#4CA81F"
      />
      <path
        d="M0 940 C240 900, 470 975, 800 920 V1000 H0 Z"
        fill={modeCfg.accentHex}
      />
    </svg>
  );
};
