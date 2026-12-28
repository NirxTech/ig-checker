# follback

**Instagram Follower Analyzer** — aplikasi web statis berbasis browser untuk menganalisis daftar **Followers** dan **Following** Instagram dari file ekspor JSON resmi Meta/Instagram tanpa login, tanpa password, dan tanpa server backend.

> **Pemberitahuan Independen:** Aplikasi ini merupakan proyek independen yang dibuat oleh Muhammad Zahran dan tidak berafiliasi dengan Instagram maupun Meta.

---

## Tujuan Produk

**follback** membantu pengguna Instagram memahami peta hubungan akun secara cepat dan akurat berdasarkan satu *snapshot* ekspor data resmi:

- **Total Followers** — akun unik yang mengikuti kamu
- **Total Following** — akun unik yang kamu ikuti
- **Mutual** — saling mengikuti dua arah ($F \cap G$)
- **Tidak Follback** — kamu ikuti tetapi belum mengikuti balik ($G \setminus F$)
- **Belum Kamu Follback** — mengikuti kamu tetapi belum kamu ikuti balik ($F \setminus G$)

---

## Fitur Utama (V3 — Modern Product UI / Cobalt & Slate)

- **Identitas Merek `follback` (Split F / Cobalt & Slate):** Aset vektor resmi dengan geometri Split F terjaga, wordmark `follback` berukuran tegas (`25px` bold) dalam header kompak `65px`, serta animasi Split F interaktif (`420–540ms` *spring restoration*) saat hover, fokus keyboard, dan sentuhan mobile.
- **Unggah File JSON Interaktif:** Dual dropzone (`Followers JSON` multi-file & `Following JSON`) dengan *spotlight hover*, drag-and-drop, validasi konten, serta deteksi file tertukar lengkap dengan tombol tukar satu klik.
- **Sistem Animasi Menyeluruh (Hero hingga Below-the-Fold):** Headline clip-mask `1200ms`, viewport scroll-reveal pada bagian Panduan (dengan *Cobalt line-draw* dan stagger kartu), FAQ, dan Footer, ditambah animasi penghitung angka (`1100–1150ms`), konstruksi chart (`1200–1250ms`), indikator tab meluncur, drawer Tentang, serta *bottom sheet* navigasi khusus mobile.
- **Panduan Interaktif 15 Langkah ("Bingung gimana caranya?"):** Stepper responsif (modal desktop / *bottom sheet* mobile) dengan transisi arah langkah, indikator progres, dan penekanan khusus pada format **JSON** serta rentang **Sepanjang waktu**.
- **Dashboard & 3 Visualisasi Akurat:**
  1. **Ringkasan Daftar Following (Donut Interaktif):** Mutual vs Tidak Follback dengan basis **Total Following**.
  2. **Komposisi Daftar Followers (Donut Interaktif):** Mutual vs Belum Kamu Follback dengan basis **Total Followers**.
  3. **Perbandingan Kategori Hubungan (Horizontal Bar Chart):** Perbandingan langsung tiga kategori akun unik dengan *hover highlight*.
- **Eksplorasi Daftar Akun & Ekspor Lokal:** 5 tab kategori dengan indikator tab bergeser (*sliding Cobalt pill*), pencarian username, pengurutan A-Z / Z-A, paginasi ringan, salin username, tautan profil Instagram tervalidasi, serta ekspor **CSV** (perlindungan *formula injection* + RFC 4180) dan **TXT**.
- **Panel Tentang & Privasi dari Navigasi Header:** Halaman utama tetap ringkas dan fokus pada analisis; cerita developer, tautan resmi, penjelasan privasi, dan tombol **Saweria** (*Traktir Developer*) dapat diakses kapan saja melalui menu **Tentang**.
- **Mode Demo ("Coba Demo"):** Data sintetis berlabel jelas yang melewati mesin parser yang sama agar pengunjung dan rekruter dapat menguji seluruh fitur secara instan.
- **Bilingual (ID / EN) & Tema Terang / Gelap:** Palet *Cobalt & Slate* (`#F7F8FC` / `#FFFFFF` / `#182233` / `#3157D5` / `#A8C8FF` pada mode terang dan `#0F1724` / `#182233` / `#F4F7FC` / `#88A8FF` pada mode gelap) dengan tipografi terpadu **DM Sans** (*self-hosted*, nol request font eksternal).

---

## Teknologi & Arsitektur

| Lapisan | Teknologi | Peran |
|---|---|---|
| Framework UI | React 19 + TypeScript (strict) | Komponen modular dengan tipe data ketat |
| Bundler | Vite 6 | Build statis ringan ke `dist/` |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) | Token desain *Cobalt & Slate* dan layout responsif *mobile-first* |
| Ikonografi | `lucide-react` | Ikon vektor seragam dengan ketebalan stroke konsisten |
| Tipografi | `@fontsource-variable/dm-sans` | Tipografi terpadu `DM Sans` di-hosting lokal (`tabular-nums`) |
| Pengujian | Vitest + React Testing Library + jsdom | 22 unit & integration test |
| Hosting Target | Cloudflare Pages (`dist/`) | Statis murni + header keamanan via `public/_headers` |

---

## Format JSON Instagram yang Didukung

Parser di `src/lib/instagramParser.ts` memvalidasi struktur isi JSON secara langsung dan mendukung:

- Array followers standar (`followers.json`, `followers_1.json`, `followers_2.json`, dst.)
- Objek following standar (`relationships_following`), termasuk format Meta terbaru di mana username tersimpan pada `title` atau tautan `href` `/_u/<username>`
- Objek followers terbungkus (`relationships_followers` / `followers`) dan koleksi bersarang (*nested relationship collection*)
- Daftar kosong yang sah (`[]` atau `{"relationships_following": []}`)

---

## Privasi & Batasan Analisis

- **100% Lokal di Browser:** Tidak ada backend server, tidak ada login Instagram, tidak ada scraping, dan tidak ada pengiriman data ke pihak ketiga (terverifikasi 0 request keluar di Chrome Network Inspector, bahkan tanpa request Google Fonts eksternal).
- **Memori Sementara:** Data hasil analisis otomatis hilang saat *Reset Analisis* atau muat ulang halaman. Hanya `ig-checker-theme` dan `ig-checker-lang` yang disimpan di `localStorage`.
- **Snapshot Tunggal:** Satu file ekspor hanya menunjukkan status saat ini, sehingga *"Tidak Follback"* tidak otomatis berarti akun tersebut pernah melakukan *unfollow*. Fitur perbandingan dua *snapshot* dijadwalkan untuk versi mendatang.

---

## Perintah Pengembangan Lokal

```bash
npm install        # Pasang dependensi
npm run dev        # Jalankan dev server lokal (http://127.0.0.1:5173)
npm run typecheck  # Periksa tipe TypeScript
npm test           # Jalankan 22 unit & integration test
npm run build      # Bangun output statis ke dist/
npm run preview    # Pratinjau production build secara lokal
```

### Kompatibilitas Cloudflare Pages

- **Build command:** `npm run build`
- **Build output directory:** `dist`

---

## Developer

**Muhammad Zahran** — Mahasiswa Informatika, Universitas Negeri Padang

- Portofolio: [porto-zahran.pages.dev](https://porto-zahran.pages.dev)
- GitHub: [github.com/NirxTech](https://github.com/NirxTech)
- Instagram: [@_aseptampan](https://www.instagram.com/_aseptampan/)
- Repositori Proyek: [github.com/NirxTech/ig-checker](https://github.com/NirxTech/ig-checker)
- Dukungan Sukarela (Saweria): [saweria.co/NirxTech](https://saweria.co/NirxTech)
