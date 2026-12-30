export type VariantId = 'bottle-1l' | 'jerrycan-5l';
export type ModeId = 'proteksi' | 'pertumbuhan' | 'profit';

export interface ProductVariantConfig {
  id: VariantId;
  label: string;
  shortLabel: string;
  volumeLiters: number;
  plannedPriceIdr: number;
  plannedPriceFormatted: string;
  unitLabel: string;
  fallbackImage: string;
  recommendedFor: string;
}

export interface ModeConfig {
  id: ModeId;
  label: string;
  accentHex: string;
  softHex: string;
  ribbonHex: string;
  archHex: string;
  capHex: string;
}

export const siteConfig = {
  brandName: 'SOY-ASOY',
  logoImage: '/assets/1798024541988.png',
  /**
   * Placeholder nomor WhatsApp B2B (format internasional tanpa '+' atau spasi).
   * Ganti dengan nomor resmi sebelum deployment produksi.
   */
  whatsappNumber: '6281234567890',
  /**
   * Set ke false untuk menyembunyikan informasi "Harga rencana".
   */
  showPrice: true,
  defaultVariant: 'bottle-1l' as VariantId,
  defaultMode: 'proteksi' as ModeId,
  modes: {
    proteksi: {
      id: 'proteksi',
      label: 'PROTEKSI',
      accentHex: '#0F6B2C',
      softHex: '#9BCB3B',
      ribbonHex: '#188038',
      archHex: '#DCEAD4',
      capHex: '#166A34',
    },
    pertumbuhan: {
      id: 'pertumbuhan',
      label: 'PERTUMBUHAN',
      accentHex: '#4CA81F',
      softHex: '#B6E055',
      ribbonHex: '#4CA81F',
      archHex: '#E3EFC9',
      capHex: '#2F871B',
    },
    profit: {
      id: 'profit',
      label: 'PROFIT',
      accentHex: '#C59A1D',
      softHex: '#E5C547',
      ribbonHex: '#D8B336',
      archHex: '#EFE4C3',
      capHex: '#7A5B14',
    },
  } satisfies Record<ModeId, ModeConfig>,
  variants: {
    'bottle-1l': {
      id: 'bottle-1l',
      label: 'Botol 1 Liter',
      shortLabel: '1 L',
      volumeLiters: 1,
      plannedPriceIdr: 85000,
      plannedPriceFormatted: 'Rp 85.000',
      unitLabel: 'botol (1 L)',
      fallbackImage: '/assets/Soy-Asoy_Seed_Coating_Bottle__1_.png',
      recommendedFor:
        'Uji coba lahan, kelompok tani, dan penangkar benih skala kecil–menengah.',
    },
    'jerrycan-5l': {
      id: 'jerrycan-5l',
      label: 'Jerigen 5 Liter',
      shortLabel: '5 L',
      volumeLiters: 5,
      plannedPriceIdr: 390000,
      plannedPriceFormatted: 'Rp 390.000',
      unitLabel: 'jerigen (5 L)',
      fallbackImage: '/assets/Soy-Asoy_Seed_Coating_Jerrycan_Label__1___1_.png',
      recommendedFor:
        'Produsen benih, distributor sarana pertanian, dan hamparan tanam luas.',
    },
  } satisfies Record<VariantId, ProductVariantConfig>,
};
