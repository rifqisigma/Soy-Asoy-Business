import React, { FormEvent, useMemo, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Download,
  Leaf,
  LogOut,
  PackageCheck,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { siteConfig, VariantId } from '../config/site';
import {
  FinanceEntry,
  INITIAL_FINANCE_ENTRIES,
  INITIAL_SALES_ORDERS,
  SalesOrder,
  formatIdr,
} from '../data/adminDemoData';

type DashboardTab = 'Ringkasan' | 'Penjualan' | 'Keuangan';
type PeriodFilter = 'Semua data' | 'Desember 2026';

const moneyCompact = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount);

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(
    new Date(`${date}T00:00:00`)
  );

const orderValue = (order: SalesOrder) => order.quantity * order.unitPriceIdr;

const orderStatusClasses: Record<SalesOrder['status'], string> = {
  Selesai: 'status-complete',
  Diproses: 'status-progress',
  Penawaran: 'status-offer',
};

const DashboardLogin: React.FC<{ onLogin: () => void; onExit: () => void }> = ({
  onLogin,
  onExit,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (username.trim() === 'admin' && password === 'admin123') {
      setError('');
      onLogin();
      return;
    }
    setError('Username atau password belum sesuai.');
  };

  return (
    <main className="admin-login">
      <section className="admin-login-card">
        <button className="admin-back-link" type="button" onClick={onExit}>
          <ArrowLeft size={16} aria-hidden="true" />
          Kembali ke showcase
        </button>
        <div className="admin-login-brand">
          <span className="admin-brand-mark"><Leaf size={22} aria-hidden="true" /></span>
          <span>SOY-ASOY <small>BUSINESS INSIGHTS</small></span>
        </div>
        <p className="admin-eyebrow">RUANG KERJA ADMIN</p>
        <h1>Senang melihatmu kembali.</h1>
        <p className="admin-login-copy">Masuk untuk melihat ringkasan penjualan dan keuangan SOY-ASOY.</p>
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-username">Username</label>
          <input
            id="admin-username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Masukkan username"
            required
          />
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Masukkan password"
            required
          />
          {error && <p className="admin-login-error" role="alert">{error}</p>}
          <button className="admin-primary-button admin-login-submit" type="submit">
            Masuk ke dashboard <ArrowUpRight size={17} aria-hidden="true" />
          </button>
        </form>
        <div className="admin-demo-hint">
          <ShieldCheck size={16} aria-hidden="true" />
          <span>Akses demo: <strong>admin</strong> / <strong>admin123</strong></span>
        </div>
        <p className="admin-demo-disclaimer">
          Login ini hanya untuk demo lokal. Gunakan autentikasi backend sebelum dipublikasikan.
        </p>
      </section>
      <aside className="admin-login-art" aria-label="Informasi dashboard">
        <div className="admin-art-orbit admin-art-orbit-one" />
        <div className="admin-art-orbit admin-art-orbit-two" />
        <div className="admin-art-copy">
          <span className="admin-art-kicker">TUMBUH DENGAN DATA</span>
          <p>Setiap angka punya cerita. Mari baca arah pertumbuhan bisnismu.</p>
          <div className="admin-art-metrics">
            <div><strong>360°</strong><span>Visibilitas usaha</span></div>
            <div><strong>1 ruang</strong><span>Semua insight penting</span></div>
          </div>
        </div>
        <div className="admin-art-leaf"><Leaf size={140} strokeWidth={0.75} aria-hidden="true" /></div>
      </aside>
    </main>
  );
};

const SalesChart: React.FC<{ entries: FinanceEntry[] }> = ({ entries }) => {
  const monthlyData = useMemo(() => {
    const months = [
      { key: '2026-10', label: 'Okt' },
      { key: '2026-11', label: 'Nov' },
      { key: '2026-12', label: 'Des' },
    ];
    return months.map((month) => {
      const monthEntries = entries.filter((entry) => entry.date.startsWith(month.key));
      return {
        ...month,
        income: monthEntries
          .filter((entry) => entry.type === 'Pemasukan')
          .reduce((sum, entry) => sum + entry.amountIdr, 0),
        expense: monthEntries
          .filter((entry) => entry.type === 'Pengeluaran')
          .reduce((sum, entry) => sum + entry.amountIdr, 0),
      };
    });
  }, [entries]);

  const maxAmount = Math.max(...monthlyData.flatMap((month) => [month.income, month.expense]), 1);
  const barHeight = (amount: number) => (amount / maxAmount) * 145;

  return (
    <div className="admin-chart-wrap">
      <div className="admin-chart-legend">
        <span><i className="legend-income" /> Pemasukan</span>
        <span><i className="legend-expense" /> Pengeluaran</span>
      </div>
      <svg className="admin-sales-chart" viewBox="0 0 760 220" role="img" aria-label="Grafik pemasukan dan pengeluaran per bulan">
        {[0, 1, 2, 3].map((line) => {
          const y = 30 + line * 47;
          return <line key={line} x1="52" x2="742" y1={y} y2={y} className="chart-grid-line" />;
        })}
        {monthlyData.map((month, index) => {
          const center = 165 + index * 225;
          const incomeHeight = barHeight(month.income);
          const expenseHeight = barHeight(month.expense);
          return (
            <g key={month.key}>
              <rect x={center - 44} y={190 - incomeHeight} width="34" height={incomeHeight} rx="8" className="chart-bar-income">
                <title>{month.label}: pemasukan {formatIdr(month.income)}</title>
              </rect>
              <rect x={center + 4} y={190 - expenseHeight} width="34" height={expenseHeight} rx="8" className="chart-bar-expense">
                <title>{month.label}: pengeluaran {formatIdr(month.expense)}</title>
              </rect>
              <text x={center} y="214" textAnchor="middle" className="chart-month-label">{month.label} 2026</text>
              <text x={center - 27} y={Math.max(28, 183 - incomeHeight)} textAnchor="middle" className="chart-value-label">
                {moneyCompact(month.income)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const ProductMix: React.FC<{ orders: SalesOrder[] }> = ({ orders }) => {
  const totals = (['bottle-1l', 'jerrycan-5l'] as VariantId[]).map((variant) => ({
    variant,
    quantity: orders
      .filter((order) => order.variant === variant)
      .reduce((sum, order) => sum + order.quantity, 0),
  }));
  const totalUnits = totals.reduce((sum, item) => sum + item.quantity, 0);
  const circumference = 2 * Math.PI * 42;
  let dashOffset = 0;

  return (
    <div className="admin-product-mix">
      <div className="admin-donut">
        <svg viewBox="0 0 112 112" role="img" aria-label="Komposisi unit terjual berdasarkan produk">
          <circle cx="56" cy="56" r="42" className="donut-track" />
          {totals.map((item, index) => {
            const length = totalUnits ? (item.quantity / totalUnits) * circumference : 0;
            const offset = dashOffset;
            dashOffset += length;
            return (
              <circle
                key={item.variant}
                cx="56"
                cy="56"
                r="42"
                className={index === 0 ? 'donut-bottle' : 'donut-jerrycan'}
                strokeDasharray={`${length} ${circumference - length}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 56 56)"
              />
            );
          })}
        </svg>
        <div className="admin-donut-center"><strong>{totalUnits}</strong><span>unit</span></div>
      </div>
      <div className="admin-product-legend">
        {totals.map((item, index) => (
          <div className="admin-product-legend-item" key={item.variant}>
            <span className={index === 0 ? 'product-dot product-dot-bottle' : 'product-dot product-dot-jerrycan'} />
            <span>{siteConfig.variants[item.variant].label}</span>
            <strong>{item.quantity} unit</strong>
          </div>
        ))}
        <p>Jumlah dari seluruh pesanan tercatat.</p>
      </div>
    </div>
  );
};

const SalesTable: React.FC<{ orders: SalesOrder[]; compact?: boolean }> = ({ orders, compact = false }) => {
  const displayedOrders = compact ? orders.slice(0, 4) : orders;
  return (
    <div className="admin-table-scroll">
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID pesanan</th><th>Mitra</th><th>Tanggal</th><th>Produk</th><th>Jumlah</th><th>Nilai pesanan</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {displayedOrders.map((order) => (
            <tr key={order.id}>
              <td className="admin-order-id">{order.id}</td>
              <td><strong>{order.partnerName}</strong><span className="admin-table-sub">{order.partnerType}</span></td>
              <td>{formatDate(order.date)}</td>
              <td>{siteConfig.variants[order.variant].shortLabel}</td>
              <td>{order.quantity}</td>
              <td className="admin-amount">{formatIdr(orderValue(order))}</td>
              <td><span className={`admin-status ${orderStatusClasses[order.status]}`}>{order.status}</span></td>
            </tr>
          ))}
          {displayedOrders.length === 0 && <tr><td colSpan={7} className="admin-empty">Belum ada data pada periode ini.</td></tr>}
        </tbody>
      </table>
    </div>
  );
};

const FinanceTable: React.FC<{ entries: FinanceEntry[] }> = ({ entries }) => (
  <div className="admin-table-scroll">
    <table className="admin-table admin-finance-table">
      <thead>
        <tr><th>Tanggal</th><th>Kategori &amp; keterangan</th><th>Tipe</th><th>Nominal</th></tr>
      </thead>
      <tbody>
        {entries.map((entry) => (
          <tr key={entry.id}>
            <td>{formatDate(entry.date)}</td>
            <td><strong>{entry.category}</strong><span className="admin-table-sub">{entry.description}</span></td>
            <td>
              <span className={`admin-ledger-type ${entry.type === 'Pemasukan' ? 'ledger-in' : 'ledger-out'}`}>
                {entry.type === 'Pemasukan' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                {entry.type}
              </span>
            </td>
            <td className={`admin-amount ${entry.type === 'Pemasukan' ? 'amount-in' : 'amount-out'}`}>
              {entry.type === 'Pemasukan' ? '+' : '−'}{formatIdr(entry.amountIdr)}
            </td>
          </tr>
        ))}
        {entries.length === 0 && <tr><td colSpan={4} className="admin-empty">Belum ada transaksi pada periode ini.</td></tr>}
      </tbody>
    </table>
  </div>
);

export const AdminDashboard: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [tab, setTab] = useState<DashboardTab>('Ringkasan');
  const [period, setPeriod] = useState<PeriodFilter>('Semua data');
  const [search, setSearch] = useState('');

  const filteredFinance = useMemo(
    () => INITIAL_FINANCE_ENTRIES.filter((entry) => period === 'Semua data' || entry.date.startsWith('2026-12')),
    [period]
  );
  const filteredOrders = useMemo(
    () => INITIAL_SALES_ORDERS.filter((order) => period === 'Semua data' || order.date.startsWith('2026-12')),
    [period]
  );
  const searchTerm = search.trim().toLocaleLowerCase('id-ID');
  const searchedOrders = filteredOrders.filter((order) =>
    `${order.id} ${order.partnerName} ${order.partnerType} ${siteConfig.variants[order.variant].label}`
      .toLocaleLowerCase('id-ID')
      .includes(searchTerm)
  );
  const searchedFinance = filteredFinance.filter((entry) =>
    `${entry.id} ${entry.category} ${entry.description}`.toLocaleLowerCase('id-ID').includes(searchTerm)
  );

  const income = filteredFinance
    .filter((entry) => entry.type === 'Pemasukan')
    .reduce((sum, entry) => sum + entry.amountIdr, 0);
  const expense = filteredFinance
    .filter((entry) => entry.type === 'Pengeluaran')
    .reduce((sum, entry) => sum + entry.amountIdr, 0);
  const orderTotal = filteredOrders.reduce((sum, order) => sum + orderValue(order), 0);
  const completeOrders = filteredOrders.filter((order) => order.status === 'Selesai').length;
  const pendingOrders = filteredOrders.filter((order) => order.status !== 'Selesai').length;

  const exportCsv = () => {
    const rows = tab === 'Keuangan'
      ? [
          ['Tanggal', 'Kategori', 'Keterangan', 'Tipe', 'Nominal (IDR)'],
          ...searchedFinance.map((entry) => [entry.date, entry.category, entry.description, entry.type, entry.amountIdr]),
        ]
      : [
          ['ID Pesanan', 'Tanggal', 'Mitra', 'Jenis Mitra', 'Produk', 'Jumlah', 'Nilai Pesanan (IDR)', 'Status'],
          ...searchedOrders.map((order) => [
            order.id,
            order.date,
            order.partnerName,
            order.partnerType,
            siteConfig.variants[order.variant].label,
            order.quantity,
            orderValue(order),
            order.status,
          ]),
        ];
    const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\r\n')}`;
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `soy-asoy-${tab.toLocaleLowerCase('id-ID')}-2026.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return <DashboardLogin onLogin={() => setAuthenticated(true)} onExit={onExit} />;
  }

  const tabs: { label: DashboardTab; icon: React.ReactNode }[] = [
    { label: 'Ringkasan', icon: <BarChart3 size={18} /> },
    { label: 'Penjualan', icon: <PackageCheck size={18} /> },
    { label: 'Keuangan', icon: <Wallet size={18} /> },
  ];

  return (
    <main className="admin-app">
      <aside className="admin-sidebar">
        <button type="button" className="admin-sidebar-brand" onClick={() => setTab('Ringkasan')}>
          <span className="admin-brand-mark"><Leaf size={20} aria-hidden="true" /></span>
          <span>SOY-ASOY<small>BUSINESS INSIGHTS</small></span>
        </button>
        <div className="admin-sidebar-label">WORKSPACE</div>
        <nav className="admin-side-nav" aria-label="Navigasi dashboard">
          {tabs.map((item) => (
            <button
              type="button"
              key={item.label}
              className={tab === item.label ? 'admin-side-link is-active' : 'admin-side-link'}
              onClick={() => { setTab(item.label); setSearch(''); }}
            >
              {item.icon}<span>{item.label}</span>
              {tab === item.label && <span className="admin-active-mark" />}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <div className="admin-security-note"><ShieldCheck size={18} /><span>Mode demo lokal<small>Data contoh, belum tersambung database</small></span></div>
          <button type="button" className="admin-side-link admin-exit-link" onClick={onExit}>
            <ArrowLeft size={18} /><span>Kembali ke showcase</span>
          </button>
        </div>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div className="admin-mobile-brand">
            <span className="admin-brand-mark"><Leaf size={18} /></span>
            <strong>SOY-ASOY</strong>
          </div>
          <div className="admin-breadcrumb">Workspace <span>/</span> <strong>{tab}</strong></div>
          <div className="admin-profile">
            <span className="admin-avatar">A</span>
            <span><strong>Admin</strong><small>Administrator</small></span>
            <button type="button" aria-label="Keluar dari dashboard" title="Keluar" onClick={() => setAuthenticated(false)}>
              <LogOut size={17} />
            </button>
          </div>
        </header>

        <div className="admin-content">
          <div className="admin-page-heading">
            <div>
              <p className="admin-eyebrow">OVERVIEW BISNIS</p>
              <h1>{tab === 'Ringkasan' ? 'Ringkasan bisnis' : tab}</h1>
              <p>Pantau performa SOY-ASOY dan ambil keputusan dengan lebih percaya diri.</p>
            </div>
            <div className="admin-heading-actions">
              <label className="admin-period-select">
                <span className="sr-only">Pilih periode laporan</span>
                <select value={period} onChange={(event) => setPeriod(event.target.value as PeriodFilter)}>
                  <option>Semua data</option>
                  <option>Desember 2026</option>
                </select>
              </label>
              <button type="button" className="admin-export-button" onClick={exportCsv}>
                <Download size={16} /> <span>Ekspor CSV</span>
              </button>
            </div>
          </div>

          <section className="admin-stat-grid" aria-label="Indikator utama">
            <article className="admin-stat-card">
              <div className="admin-stat-top"><span>Total pemasukan</span><i className="stat-icon stat-green"><ArrowDownLeft size={18} /></i></div>
              <strong>{formatIdr(income)}</strong>
              <p><span className="stat-caption">Kas masuk tercatat</span><span className="stat-period">{period}</span></p>
            </article>
            <article className="admin-stat-card">
              <div className="admin-stat-top"><span>Total pengeluaran</span><i className="stat-icon stat-orange"><ArrowUpRight size={18} /></i></div>
              <strong>{formatIdr(expense)}</strong>
              <p><span className="stat-caption">Kas keluar tercatat</span><span className="stat-period">{period}</span></p>
            </article>
            <article className="admin-stat-card">
              <div className="admin-stat-top"><span>Arus kas bersih</span><i className="stat-icon stat-lime"><Wallet size={18} /></i></div>
              <strong className={income - expense < 0 ? 'stat-negative' : ''}>{formatIdr(income - expense)}</strong>
              <p><span className="stat-caption">Pemasukan − pengeluaran</span><span className="stat-period">{period}</span></p>
            </article>
            <article className="admin-stat-card">
              <div className="admin-stat-top"><span>Nilai pesanan</span><i className="stat-icon stat-gold"><Boxes size={18} /></i></div>
              <strong>{formatIdr(orderTotal)}</strong>
              <p><span className="stat-caption">{filteredOrders.length} pesanan tercatat</span><span className="stat-period">{period}</span></p>
            </article>
          </section>

          {tab === 'Ringkasan' && (
            <div className="admin-overview-grid">
              <section className="admin-panel admin-chart-panel">
                <div className="admin-panel-heading">
                  <div><h2>Arus kas</h2><p>Perbandingan pemasukan dan pengeluaran</p></div>
                  <span className="admin-panel-period">Okt — Des 2026</span>
                </div>
                <SalesChart entries={filteredFinance} />
              </section>
              <section className="admin-panel admin-mix-panel">
                <div className="admin-panel-heading">
                  <div><h2>Komposisi produk</h2><p>Distribusi unit pada pesanan</p></div>
                </div>
                <ProductMix orders={filteredOrders} />
              </section>
              <section className="admin-panel admin-recent-panel">
                <div className="admin-panel-heading">
                  <div><h2>Pesanan terbaru</h2><p>Ringkasan aktivitas penjualan</p></div>
                  <button type="button" className="admin-text-button" onClick={() => setTab('Penjualan')}>Lihat semua <ArrowUpRight size={15} /></button>
                </div>
                <SalesTable orders={filteredOrders} compact />
              </section>
              <section className="admin-panel admin-pulse-panel">
                <div className="admin-panel-heading"><div><h2>Status penjualan</h2><p>Alur pemenuhan pesanan</p></div></div>
                <div className="admin-pipeline">
                  <div className="pipeline-count"><span className="pipeline-dot pipeline-finished" /><span>Selesai</span><strong>{completeOrders}</strong></div>
                  <div className="pipeline-count"><span className="pipeline-dot pipeline-open" /><span>Dalam proses</span><strong>{pendingOrders}</strong></div>
                  <div className="admin-pipeline-note"><PackageCheck size={17} /><span>Nilai pesanan aktif: <strong>{formatIdr(filteredOrders.filter((order) => order.status !== 'Selesai').reduce((sum, order) => sum + orderValue(order), 0))}</strong></span></div>
                </div>
              </section>
            </div>
          )}

          {tab !== 'Ringkasan' && (
            <section className="admin-panel admin-full-table-panel">
              <div className="admin-panel-heading admin-table-heading">
                <div>
                  <h2>{tab === 'Penjualan' ? 'Daftar pesanan' : 'Buku kas'}</h2>
                  <p>{tab === 'Penjualan' ? `${searchedOrders.length} pesanan ditemukan` : `${searchedFinance.length} transaksi ditemukan`}</p>
                </div>
                <label className="admin-search">
                  <Search size={16} aria-hidden="true" />
                  <span className="sr-only">Cari data</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder={tab === 'Penjualan' ? 'Cari mitra atau pesanan' : 'Cari kategori atau keterangan'}
                  />
                </label>
              </div>
              {tab === 'Penjualan' ? <SalesTable orders={searchedOrders} /> : <FinanceTable entries={searchedFinance} />}
              <p className="admin-data-footnote">* Data ini adalah data demo lokal, belum mewakili transaksi bisnis aktual.</p>
            </section>
          )}

          <footer className="admin-footer-note">
            <span>SOY-ASOY Business Insights</span><span>Data demo lokal · Terakhir diperbarui 31 Des 2026</span>
          </footer>
        </div>
      </section>
    </main>
  );
};
