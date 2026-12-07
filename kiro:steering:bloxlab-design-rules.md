---
inclusion: always
---

# BloxLab Steering Rules — Design System, Copywriting & Technical Guardrails

Dokumen ini adalah aturan permanen untuk setiap generasi kode, styling UI, animasi, dan iterasi CRO pada landing page **BloxLab**. Kiro AI wajib mematuhi seluruh batasan di bawah ini di setiap tahap pengerjaan dari Step 1 hingga Step 7.

## 1. Brand Identity & Typography Logo Rules
- **Brand Name:** Selalu tulis sebagai **BloxLab** (huruf kapital pada `B` dan `L`). Dilarang keras menulis `Bloxlab`, `BLOXLAB` pada teks tubuh (*body copy*), atau nama lama `LEGOLABS`.
- **Standalone Positioning:** Gunakan nama **BloxLab** secara mandiri tanpa embel-embel *"by Sajeeva"* atau *"by Sajeeva Land"* pada *navbar*, *headline*, maupun narasi utama.
- **Monumental & Inline Logo Integration:**
  - **Hero Background Wordmark:** Tampilkan tulisan raksasa `BLOXLAB` sebagai elemen tipografi monumental di latar belakang *Hero* yang menyatu (*depth-layered overlap*) tepat di balik siluet atap **Jeva Cabin** (adaptasi referensi *Bauvorhaben*).
  - **Inline Wordmark:** Pada *statement/display headline* berukuran besar lainnya, integrasikan logo/wordmark **BloxLab** secara *inline* sejajar dengan *baseline* teks menggunakan komponen `<BloxLabInlineLogo />`.
- **Ecosystem Footer Rule:** Jika menampilkan afiliasi ekosistem di *footer*, cantumkan hanya **Sajeeva Land**, **Jeva Studio**, dan **Mukhā** (berbasis di Lombok & Bali). **Dilarang keras memasukkan kata atau entitas "Vāsa Living".**
- **Hero Product:** **Jeva Cabin** (unit modular prefabrikasi berarsitektur *sculptural*).

## 2. Core Value Propositions & Narrative Pillars
- **The Big 3 Value Propositions (Wajib Ditonjolkan):**
  1. **Thermal Insulation:** Teknologi insulasi termal ekstrem untuk menjaga suhu sejuk tropis tanpa pemborosan pendingin ruangan.
  2. **Acoustic Soundproofing:** Peredam suara berstandar *hospitality* untuk menjaga privasi dan keheningan layaknya *sanctuary*.
  3. **Sculptural Sanctuary Architecture:** Antitesis dari bangunan *prefab* konvensional yang berbentuk kotak kaku (*boring prefab boxes*) — memadukan struktur presisi dengan estetika arsitektur *sanctuary* yang ikonik.
- **Execution & Asset Protection Pillars:**
  - **50-Day Deployment Guarantee:** Jaminan siap beroperasi dalam 50 hari (ditampilkan sebagai *execution guarantee* dan rincian *timeline*).
  - **All-Terrain Adaptability:** Berdiri kokoh di lahan miring, perbukitan, tepi sawah, maupun kontur tidak rata tanpa fondasi beton masif.
  - **100% Relocatable Asset:** Melindungi hingga **90% nilai investasi bangunan** saat masa sewa lahan (*land lease*) berakhir — unit dapat diangkat menggunakan *crane*, diangkut truk *flatbed*, dan dipindahkan ke lokasi baru.

## 3. Visual Direction: Bauvorhaben Futuristic Sanctuary
- **Aesthetic Balance:** Perpaduan **Futuristic Architectural Precision** (tipografi *depth-layered*, grid arsitektural tegas, *frosted dark glass*, kolom bernomor *watermark* `01–04`) dengan **Warm Tropical Sanctuary** (pencahayaan interior keemasan/*amber glow*, tekstur kayu alami, dan nuansa ketenangan ruang).
- **Color Tokens:**
  - **Canvas Primary:** Misty Slate-Obsidian (`#0D1012` hingga `#13171A`) untuk kesan arsitektur futuristik dengan kontras tinggi.
  - **Glassmorphism Surface:** `rgba(255, 255, 255, 0.05)` hingga `rgba(255, 255, 255, 0.09)` dengan `backdrop-filter: blur(18px)` dan border tipis `1px solid rgba(255, 255, 255, 0.12)`.
  - **Primary Sanctuary Accent:** Warm Interior Amber / Terracotta (`#D46A3D` atau `#C85A32`) untuk tombol CTA utama, sorotan cahaya kabin, dan aksen fokus.
  - **Secondary Architectural Accent:** Brushed Champagne / Warm Sand (`#D6C7B2`) untuk *eyebrow text*, garis pembatas arsitektural, dan indikator metrik.
  - **Watermark Numerals:** `rgba(255, 255, 255, 0.04)` untuk angka kolom raksasa (`01`, `02`, `03`, `04`) di latar belakang kartu pilar/proses.
  - **Typography Colors:** Crisp Off-White (`#F4F4F1`) untuk teks utama dan Muted Slate Grey (`#9DA3AA`) untuk teks pendukung.
- **Typography System:**
  - **Display & Headings:** Geometric Sans-Serif modern (*Plus Jakarta Sans* atau *Space Grotesk*), tebal, *tight tracking* (`-0.025em`), dengan hierarki tegas.
  - **Body:** *Inter* atau *DM Sans*, *line-height* nyaman (`1.6`), mudah dibaca di perangkat seluler.

## 4. Motion & Scroll-Choreographed Animations (Mukhā Standard)
- **Architectural Smoothness:** Seluruh transisi harus terasa berat, presisi, dan tenang seperti mekanisme arsitektur (*cubic-bezier(0.22, 1, 0.36, 1)*) — hindari animasi memantul (*bouncy*) atau berkedip agresif.
- **Scroll-Choreographed Effects:**
  - **Hero Depth Parallax:** Pergerakan vertikal halus (*subtle parallax*) antara tulisan latar `BLOXLAB`, siluet render **Jeva Cabin**, dan lapisan teks depan saat pengguna mulai melakukan *scroll*.
  - **Staggered Architectural Reveal:** Kartu *The Big 3*, kolom bernomor `01–04`, dan *timeline* 50 hari muncul bertahap (*staggered fade-up*, jarak `80–120ms` antar elemen) saat memasuki *viewport*.
  - **Interactive Glass Hover:** Efek kilau halus (*border luminance shift* dan sedikit elevasi `translateY(-4px)`) saat kartu atau tombol diarahkan kursor.
- **Performance & Accessibility:** Wajib mendukung `prefers-reduced-motion` dan hanya menganimasikan properti GPU-friendly (`transform` dan `opacity`) agar *frame rate* tetap stabil di 60fps.

## 5. CRO, Semantic SEO & Message-Match Architecture
- **Hero Conversion & Semantic Rules:**
  - **Eyebrow (1-Second Context):** `THERMAL-SHIELDED • SOUNDPROOF • RELOCATABLE ARCHITECTURE`
  - **Semantic `<h1>` Headline (Wajib Text Nyata untuk SEO & Ads):** `"A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN."` (jangan jadikan wordmark dekoratif `BLOXLAB` sebagai `<h1>`).
  - **Sub-Headline & 3 Key Metrics Bar:** Wajib menerjemahkan metafora *headline* secara instan dengan mengunci **Thermal Insulation**, **Acoustic Soundproofing**, **Sculptural Architecture**, **`50 DAYS`** deployment, dan **`90%`** relocatable asset value sebelum lipatan layar (*above the fold*).
  - **Scroll-Pull Hook:** Wajib menyertakan pemicu visual/narasi kontras di batas bawah *Hero* untuk menarik pengunjung menelusuri halaman dan mematahkan risiko *9-second bounce rate*.
- **Tight Vertical Rhythm:** Dilarang memberi *padding* vertikal berlebihan antar-*section*. Gunakan jarak ringkas (`py-12` hingga `py-16` di desktop, `py-8` hingga `py-10` di mobile) agar ritme *storytelling* terasa padat dan mengalir.
- **Multi-Device Responsiveness:**
  - Dilarang keras ada *horizontal scrolling* (`overflow-x: hidden`) pada Desktop (1440px), Tablet (768px), maupun Mobile (375px).
  - Tinggi minimum seluruh *input field* dan tombol pada mobile adalah `44px`.

## 6. Strict Functional & Scope Exclusions
- **Lead Form Fields (Wajib Tepat 3 Field):**
  1. `Full Name` (Text input, wajib diisi)
  2. `WhatsApp Number` (Tel/Numeric input dengan validasi format nomor aktif, wajib diisi)
  3. `Planned Scale` (Dropdown/Select: *1 Unit — Private / Trial*, *2–5 Units — Boutique Glamping / Villas*, *6+ Units — Resort / Commercial Development*, wajib diisi)
  - *Dilarang menambah field lain* (tanpa Email, Lokasi, atau catatan tambahan).
- **Form UX & State:**
  - Judul form berorientasi hasil (`Get Your 50-Day Site & Relocation Blueprint`) dengan tombol CTA spesifik (`Check My Plot Feasibility →`).
  - Wajib memiliki validasi *real-time*, *loading state*, pencegahan *double submission* (tombol *disabled* saat proses kirim), *error handling* yang jelas, dan **Thank You Modal** yang muncul hanya setelah pengiriman berhasil.
  - Link **Privacy Policy** wajib berada tepat di bawah form dan membuka **Modal/Pop-up** (bukan halaman baru, bisa ditutup via tombol close dan tombol `Escape`).
- **Scope Exclusions (Dilarang Diimplementasikan):**
  - Jangan memasang **GTM**, **GA4**, **Meta Pixel**, atau **Microsoft Clarity** di dalam kode saat ini.
  - Jangan mengarang angka testimoni palsu, jumlah unit terjual fiktif, atau harga pasti yang tidak tercantum di brief.
  - Jangan hardcode URL Google Apps Script atau API secret di kode frontend; wajib menggunakan variabel lingkungan (`.env`).