import * as THREE from 'three';
import { ModeId, siteConfig, VariantId } from '../config/site';

let cachedLogoDataUrl: string | null = null;

async function getLogoDataUrl(): Promise<string> {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  try {
    const res = await fetch(siteConfig.logoImage);
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read logo'));
      reader.readAsDataURL(blob);
    });
    cachedLogoDataUrl = dataUrl;
    return dataUrl;
  } catch {
    return '';
  }
}

function buildLabelSvgString(
  variant: VariantId,
  mode: ModeId,
  logoHref: string
): string {
  const modeCfg = siteConfig.modes[mode];
  const badgeText = variant === 'bottle-1l' ? '1 L' : '5 L';
  const logoTag = logoHref
    ? `<image href="${logoHref}" x="280" y="78" width="240" height="200" preserveAspectRatio="xMidYMid meet" />`
    : `<circle cx="400" cy="175" r="72" fill="#9BCB3B" />`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="2048" height="2048">
    <defs>
      <linearGradient id="labelBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FAF6EC" />
        <stop offset="100%" stop-color="#F5EEDF" />
      </linearGradient>
    </defs>
    <rect width="800" height="1000" rx="28" fill="url(#labelBg)" />
    <rect x="0" y="0" width="800" height="22" fill="${modeCfg.accentHex}" />
    <rect x="610" y="54" width="130" height="58" rx="29" fill="${modeCfg.accentHex}" />
    <text x="675" y="94" text-anchor="middle" fill="#F5EEDF" font-family="Inter Tight, Arial, sans-serif" font-weight="900" font-size="32">${badgeText}</text>
    ${logoTag}
    <text x="400" y="330" text-anchor="middle" fill="#0F6B2C" font-family="Inter Tight, Arial, sans-serif" font-weight="900" font-size="74" letter-spacing="-2">SOY-ASOY</text>
    <text x="400" y="386" text-anchor="middle" fill="#14110F" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="700" font-size="32">Seed Coating Kedelai</text>
    <text x="400" y="428" text-anchor="middle" fill="#5B3F26" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="600" font-size="24">Berbasis Alginat Rumput Laut</text>
    <line x1="90" y1="474" x2="710" y2="474" stroke="#0F6B2C" stroke-opacity="0.18" stroke-width="3" />
    <g transform="translate(155, 585)">
      <circle cx="0" cy="0" r="56" fill="#0F6B2C" fill-opacity="0.1" stroke="${modeCfg.accentHex}" stroke-width="4" />
      <path d="M0 -30 L24 -20 V2 C24 18 12 30 0 35 C-12 30 -24 18 -24 2 V-20 Z" fill="none" stroke="#0F6B2C" stroke-width="4.5" stroke-linejoin="round" />
      <path d="M-8 10 C-8 -6 4 -12 12 -12 C12 2 4 12 -8 10 Z" fill="#4CA81F" />
      <text x="0" y="88" text-anchor="middle" fill="#14110F" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="700" font-size="22">Proteksi</text>
    </g>
    <line x1="278" y1="535" x2="278" y2="675" stroke="#0F6B2C" stroke-opacity="0.15" stroke-width="2.5" />
    <g transform="translate(400, 585)">
      <circle cx="0" cy="0" r="56" fill="#4CA81F" fill-opacity="0.12" stroke="${modeCfg.softHex}" stroke-width="4" />
      <path d="M-24 18 L-6 2 L8 10 L24 -14" fill="none" stroke="#0F6B2C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M14 -14 H24 V-4" fill="none" stroke="#0F6B2C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M0 24 V-4 C0 -18 12 -24 18 -24 C18 -10 10 0 0 -2" fill="#4CA81F" />
      <text x="0" y="88" text-anchor="middle" fill="#14110F" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="700" font-size="22">Pertumbuhan</text>
    </g>
    <line x1="522" y1="535" x2="522" y2="675" stroke="#0F6B2C" stroke-opacity="0.15" stroke-width="2.5" />
    <g transform="translate(645, 585)">
      <circle cx="0" cy="0" r="56" fill="#E5C547" fill-opacity="0.24" stroke="#E5C547" stroke-width="4" />
      <circle cx="0" cy="0" r="26" fill="#E5C547" stroke="#5B3F26" stroke-width="4" />
      <text x="0" y="9" text-anchor="middle" fill="#5B3F26" font-family="Inter Tight, Arial, sans-serif" font-weight="900" font-size="24">Rp</text>
      <text x="0" y="88" text-anchor="middle" fill="#14110F" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="700" font-size="22">Profit</text>
    </g>
    <g transform="translate(64, 728)">
      <rect width="74" height="74" rx="10" fill="#FFFFFF" stroke="#0F6B2C" stroke-width="2.5" />
      <rect x="10" y="10" width="20" height="20" fill="#14110F" />
      <rect x="44" y="10" width="20" height="20" fill="#14110F" />
      <rect x="10" y="44" width="20" height="20" fill="#14110F" />
      <rect x="38" y="38" width="12" height="12" fill="#0F6B2C" />
      <rect x="54" y="52" width="10" height="12" fill="#14110F" />
      <text x="90" y="30" fill="#5B3F26" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="700" font-size="18">BATCH: SA-2026-DEV</text>
      <text x="90" y="56" fill="#0F6B2C" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="600" font-size="16">Alginat 0,20% · PVP 1,80% · B. japonicum</text>
    </g>
    <path d="M0 870 C180 810, 360 925, 560 855 C670 815, 750 845, 800 865 V1000 H0 Z" fill="#9BCB3B" fill-opacity="0.65" />
    <path d="M0 905 C210 850, 420 950, 640 885 C720 862, 770 880, 800 895 V1000 H0 Z" fill="#4CA81F" />
    <path d="M0 940 C240 900, 470 975, 800 920 V1000 H0 Z" fill="${modeCfg.accentHex}" />
  </svg>`;
}

/**
 * Merasterisasi SVG label ke canvas 2048px menjadi THREE.CanvasTexture (sRGB, anisotropy maks).
 */
export async function createLabelTexture(
  variant: VariantId,
  mode: ModeId,
  maxAnisotropy = 8
): Promise<THREE.CanvasTexture> {
  const logoHref = await getLogoDataUrl();
  const svgStr = buildLabelSvgString(variant, mode, logoHref);
  const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const blobUrl = URL.createObjectURL(svgBlob);

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 2048;
  const ctx = canvas.getContext('2d');

  await new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (ctx) {
        ctx.clearRect(0, 0, 2048, 2048);
        ctx.drawImage(img, 0, 0, 2048, 2048);
      }
      URL.revokeObjectURL(blobUrl);
      resolve();
    };
    img.onerror = () => {
      URL.revokeObjectURL(blobUrl);
      resolve();
    };
    img.src = blobUrl;
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}
