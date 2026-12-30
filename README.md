# SOY-ASOY — Website Promosi Scroll-Driven 3D Prosedural

Website promosi B2B bergaya *scroll-driven cinematic storytelling* untuk **SOY-ASOY** (pelapis benih kedelai cair berbasis natrium alginat *Sargassum siliquosum*, PVP K30, dan *Bradyrhizobium japonicum*).

Seluruh objek 3D dibuat **secara prosedural** menggunakan **Three.js + React Three Fiber + Drei** (tanpa file model `.glb` dan tanpa video), dikendalikan oleh satu `<Canvas>` persisten yang digerakkan **GSAP ScrollTrigger + Lenis**.

---

## Arsitektur Utama

- `src/three/Bottle1L.tsx` — Botol 1 L prosedural (`LatheGeometry` badan plastik putih `MeshPhysicalMaterial`, tutup `#166A34` bergerigi + cincin segel, label melengkung `140°`).
- `src/three/Jerrycan5L.tsx` — Jerigen 5 L prosedural (`RoundedBox`, gagang `ExtrudeGeometry` berlubang, tutup hijau atas, label depan sedikit melengkung).
- `src/components/LabelSVG.tsx` & `src/three/createLabelTexture.ts` — Label vektor SVG (logo polong, judul, tiga ikon bulat Proteksi/Pertumbuhan/Profit, gelombang hijau, badge `1 L`/`5 L`, kode batch/QR) yang dirasterisasi ke `<canvas>` `2048px` menjadi `THREE.CanvasTexture` (`sRGB`, *max anisotropy*).
- `src/three/CompanionObjects.tsx` — Biji kedelai `InstancedMesh` (`60` desktop / `28` mobile), pita alginat `TubeGeometry` (`CatmullRomCurve3`, `transmission` nonaktif di mobile `<768px`), partikel `Points` di Hero, dan 3 bentuk formula di Bab 03.
- `src/three/StudioLights.tsx` — `<Environment>` lokal dengan `<Lightformer>` tanpa fetch CDN eksternal.
- `src/three/SceneCanvas.tsx` — Satu `<Canvas>` persisten (`dpr` `[1, 2]` / `[1, 1.5]` di mobile, ACESFilmicToneMapping, `ContactShadows`, jeda render saat tab tidak aktif, dan `OrbitControls` terbatas di Bab 04 Turntable).
- `src/components/ProductStage25D.tsx` — Fallback 2.5D otomatis saat WebGL gagal/tidak didukung atau `prefers-reduced-motion` aktif.
- `src/config/site.ts` — Konfigurasi nomor WhatsApp placeholder, flag `showPrice`, konfigurasi Mode (`proteksi`, `pertumbuhan`, `profit`), dan harga rencana varian.
- `src/content/siteContent.ts` — Seluruh teks halaman dalam satu file terpusat.

---

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Build statis untuk produksi (`dist/`):

```bash
npm run build
npm run preview
```

---

## Deploy Statis (Vercel / Cloudflare Pages)

- **Vercel:** Build Command `npm run build`, Output Directory `dist`.
- **Cloudflare Pages:** Build Command `npm run build`, Build Output Directory `dist`.

---

## Asumsi & Catatan Konten

- **Aset PNG:** File di `public/assets/` (`Soy-Asoy_Seed_Coating_Bottle__1_.png`, `Soy-Asoy_Seed_Coating_Jerrycan_Label__1___1_.png`, `1798024541988.png`) digunakan sebagai logo pada label, Open Graph, favicon, dan fallback 2.5D.
- **Nomor WhatsApp:** `whatsappNumber` di `src/config/site.ts` (`6281234567890`) adalah placeholder; ganti sebelum deployment produksi.
- **Harga Rencana:** Dikontrol lewat `showPrice` di `src/config/site.ts`.
- **Spesifikasi Target:** Nilai alginat `0,20%`, PVP `1,80%`, `≥ 1×10⁹ CFU/mL`, dan masa simpan `≥ 6 bulan` ditulis eksplisit sebagai **target pengembangan** (belum diverifikasi lab final).
- **Model B2B:** Tidak ada keranjang belanja, checkout, atau payment gateway; CTA mengarah ke modal yang membentuk tautan WhatsApp otomatis.
