import { VariantId } from '../config/site';

export type OrderStatus = 'Penawaran' | 'Diproses' | 'Selesai';

export interface SalesOrder {
  id: string;
  date: string;
  partnerName: string;
  partnerType: 'Produsen Benih' | 'Distributor' | 'Kelompok Tani';
  variant: VariantId;
  quantity: number;
  unitPriceIdr: number;
  status: OrderStatus;
}

export type CashflowType = 'Pemasukan' | 'Pengeluaran';

export interface FinanceEntry {
  id: string;
  date: string;
  category: string;
  description: string;
  type: CashflowType;
  amountIdr: number;
}

export const INITIAL_SALES_ORDERS: SalesOrder[] = [
  {
    id: 'SO-2026-001',
    date: '2026-10-04',
    partnerName: 'PT Benih Nusantara',
    partnerType: 'Produsen Benih',
    variant: 'jerrycan-5l',
    quantity: 24,
    unitPriceIdr: 390000,
    status: 'Selesai',
  },
  {
    id: 'SO-2026-002',
    date: '2026-10-12',
    partnerName: 'Gapoktan Harapan Jaya',
    partnerType: 'Kelompok Tani',
    variant: 'bottle-1l',
    quantity: 45,
    unitPriceIdr: 85000,
    status: 'Selesai',
  },
  {
    id: 'SO-2026-003',
    date: '2026-11-02',
    partnerName: 'CV Agro Makmur Sentosa',
    partnerType: 'Distributor',
    variant: 'jerrycan-5l',
    quantity: 18,
    unitPriceIdr: 390000,
    status: 'Diproses',
  },
  {
    id: 'SO-2026-004',
    date: '2026-11-18',
    partnerName: 'Koperasi Tani Kedelai Mandiri',
    partnerType: 'Kelompok Tani',
    variant: 'bottle-1l',
    quantity: 60,
    unitPriceIdr: 85000,
    status: 'Selesai',
  },
  {
    id: 'SO-2026-005',
    date: '2026-12-05',
    partnerName: 'UD Tani Sejahtera',
    partnerType: 'Distributor',
    variant: 'jerrycan-5l',
    quantity: 30,
    unitPriceIdr: 390000,
    status: 'Penawaran',
  },
  {
    id: 'SO-2026-006',
    date: '2026-12-19',
    partnerName: 'Balai Benih Daerah',
    partnerType: 'Produsen Benih',
    variant: 'bottle-1l',
    quantity: 35,
    unitPriceIdr: 85000,
    status: 'Diproses',
  },
];

export const INITIAL_FINANCE_ENTRIES: FinanceEntry[] = [
  {
    id: 'FIN-001',
    date: '2026-10-02',
    category: 'Bahan Baku Rumput Laut',
    description: 'Pengadaan biomassa Sargassum siliquosum kering (batch Okt)',
    type: 'Pengeluaran',
    amountIdr: 4200000,
  },
  {
    id: 'FIN-002',
    date: '2026-10-05',
    category: 'Penjualan B2B',
    description: 'Pelunasan SO-2026-001 — PT Benih Nusantara (24 jerigen 5 L)',
    type: 'Pemasukan',
    amountIdr: 9360000,
  },
  {
    id: 'FIN-003',
    date: '2026-10-10',
    category: 'Polimer & Inokulan',
    description: 'Pembelian PVP K30 & media kultur Bradyrhizobium japonicum',
    type: 'Pengeluaran',
    amountIdr: 3650000,
  },
  {
    id: 'FIN-004',
    date: '2026-10-14',
    category: 'Penjualan B2B',
    description: 'Pelunasan SO-2026-002 — Gapoktan Harapan Jaya (45 botol 1 L)',
    type: 'Pemasukan',
    amountIdr: 3825000,
  },
  {
    id: 'FIN-005',
    date: '2026-11-01',
    category: 'Kemasan & Label',
    description: 'Cetak botol HDPE 1 L, jerigen 5 L, dan label tahan lembap',
    type: 'Pengeluaran',
    amountIdr: 2850000,
  },
  {
    id: 'FIN-006',
    date: '2026-11-20',
    category: 'Penjualan B2B',
    description: 'Pelunasan SO-2026-004 — Koperasi Tani Kedelai Mandiri (60 botol 1 L)',
    type: 'Pemasukan',
    amountIdr: 5100000,
  },
  {
    id: 'FIN-007',
    date: '2026-12-03',
    category: 'Uji & Logistik',
    description: 'Pengiriman sampel uji adaptasi dan logistik mitra distributor',
    type: 'Pengeluaran',
    amountIdr: 1750000,
  },
  {
    id: 'FIN-008',
    date: '2026-12-15',
    category: 'Penjualan B2B',
    description: 'Uang muka SO-2026-003 — CV Agro Makmur Sentosa',
    type: 'Pemasukan',
    amountIdr: 4500000,
  },
];

export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
