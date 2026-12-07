# Kiro Master Build Brief & Design System --- Landing Page BloxLab

> **Tujuan dokumen:** Satu dokumen master final yang menggabungkan *Design System Steering Rules*, *Message-Match & Conversion Gatekeeping Architecture*, *Storytelling Copywriting*, *Scroll-Choreographed Motion System*, *Functional Specifications*, dan *7-Step Execution Prompts* untuk membangun landing page **BloxLab** di Kiro AI.
>
> **Audit Final & Arsitektur Konversi (Seluruh Keputusan Terkunci):**
>
> 1. **Traffic-to-Conversion Gatekeeping (Message-Match & Semantic `<h1>`):**
>    - *Prinsip Strategis:* Hero headline bukan alat untuk mendatangkan *traffic*, melainkan **penjaga gerbang konversi** yang mencegah *traffic* (dari Meta Ads, Reels kontras, maupun *B2B outreach*) kabur di 9 detik pertama, sekaligus menjadi jangkar semantik `<h1>` bagi skor relevansi iklan (*Landing Page Experience*) dan SEO.
>    - *3-Second Hero Formula:* Menggabungkan *Eyebrow* teknis (`THERMAL-SHIELDED • SOUNDPROOF • RELOCATABLE ARCHITECTURE`), *Headline* `<h1>` emosional (**"A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN."**), serta *Sub-Headline* penjelas yang langsung mengunci **The Big 3 VP**, jaminan **50 Days**, dan proteksi **90% Relocatable**.
> 2. **Visual Reference Adaptation (Bauvorhaben Architectural Sanctuary):** Mengadaptasi gaya atmosferik *Misty Forest Slate* (`#111618`) yang dipadukan dengan pendaran cahaya interior kabin hangat (*Warm Sanctuary Amber Glow* `#E88B4D`), *Depth-Layered Display Typography* (teks dekoratif raksasa **BloxLab** sebagian berada di balik siluet atap kabin untuk efek kedalaman 3D, terpisah dari tag semantik `<h1>`), *Watermark Numeral Columns* (`01–04`), *Transparent Architectural Grid Lines*, serta galeri kartu vertikal hangat.
> 3. **Motion & Micro-Animations (Mukhā Standard):** Koreografi animasi *scroll-triggered* halus (*Framer Motion*): *depth-parallax* pada teks hero di balik atap kabin, *staggered architectural line reveals*, *watermark drift*, dan *smooth glassmorphism transitions* untuk menahan perhatian pengunjung $> 45\text{ detik}$.
> 4. **Penamaan Brand Standalone:** Menggunakan **BloxLab** secara mandiri (kapital pada `B` dan `L`) tanpa embel-embel *"by Sajeeva"* atau *"by Sajeeva Land"* pada judul, navbar, maupun copy utama.
> 5. **Inline Logo Typography:** Pada teks berukuran besar (*Hero Display Layer*, *Relocation Banner*, dan *Footer Wordmark*), logo/wordmark **BloxLab** disisipkan menyatu secara *inline* (`<BloxLabInlineLogo />`) sejajar dengan huruf besar.
> 6. **Pembersihan Ekosistem:** Menghapus kata/entitas **Vāsa Living** sepenuhnya. Jika afiliasi ekosistem ditampilkan di footer, hanya mencantumkan **Sajeeva Land**, **Jeva Studio**, dan **Mukhā** (Lombok & Bali).
> 7. **The Big 3 Value Propositions:** Mengunci tiga keunggulan utama pada **(1) Sculptural Sanctuary Architecture** (antitesis bangunan *prefab* kotak-kotak biasa), **(2) Superior Thermal Insulation**, dan **(3) Architectural Soundproofing**.
> 8. **50-Day Execution Guarantee:** Jaminan siap beroperasi dalam **50 hari** dengan *timeline* kerja 4 fase (`01–15`, `16–35`, `36–45`, `46–50`) menggunakan gaya *oversized watermark typography*.
> 9. **Narasi Investasi Lahan Utuh:** Mengintegrasikan adaptasi segala kontur (*Hillside*, *Rice Field*, *Mountain*, *Uneven Contours*, *Flat Land*) dan sistem **100% Relocatable** yang melindungi hingga **90% nilai investasi bangunan** saat masa sewa lahan habis.
> 10. **3-Field Lead Consultation Form & Scope Exclusion:** Dibatasi ketat hanya pada **Full Name**, **WhatsApp Number**, dan **Planned Scale** (`1 Unit`, `2–5 Units`, `6+ Units / Resort`), terhubung *real-time* ke Google Sheets. Tanpa GTM, GA4, Meta Pixel, atau klaim/testimoni fiktif.

---

## 1. Project Overview & Strategic Diagnosis

### Tentang BloxLab
**BloxLab** adalah sistem bangunan modular prefabrikasi generasi baru (*next-generation prefabricated modular building system*) dengan produk unggulan seperti **Jeva Cabin**.

BloxLab menyelesaikan dua masalah besar sekaligus bagi pemilik lahan dan investor properti (khususnya di Lombok, Bali, dan destinasi wisata tropis):
1. **Masalah Lahan & Sewa (*Land & Lease Risk*):** Banyak investor gagal bukan karena ide bisnisnya buruk, melainkan karena lahan mereka sulit dibangun (perbukitan curam, tepi sawah, akses terpencil, kontur tidak rata) atau karena ketakutan terbesar pemilik *land lease*: *"Apa yang terjadi pada bangunan saya jika masa sewa tanah habis?"*
2. **Masalah Kualitas Prefab Biasa (*The Prefab Stigma*):** Bangunan modular konvensional di pasaran tampak seperti kotak kontainer industri yang kaku, terasa panas seperti oven di iklim tropis, dan berisik saat hujan deras. BloxLab mematahkan stigma tersebut dengan desain arsitektur *sanctuary* yang ikonik, sejuk, dan kedap suara—siap beroperasi dalam **50 hari**.

### Arsitektur Message-Match & Solusi 9-Second Bounce Rate
Berdasarkan data perilaku audiens pada studi kasus *Mukhā*, kegagalan konversi terjadi ketika pengunjung yang datang dari konten atau iklan harus menebak *"apa produk ini dan apa untungnya buat saya"* dalam 9 detik pertama. Halaman ini mengunci konversi melalui **4 Pilar Retensi & Message-Match**:

1. **Strict Semantic Separation (`aria-hidden` Display vs. Real `<h1>`):**
   - Teks raksasa `BLOXLAB` di balik atap kabin bertindak murni sebagai elemen visual/dekoratif (`aria-hidden="true"`), sementara tag semantik utama `<h1>` disematkan pada **"A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN."** agar mesin pencari dan algoritma *Landing Page Experience* iklan membaca proposisi nilai utama secara presisi.
2. **3-Second Message-Match Continuity:**
   - Baik pengunjung datang dari iklan bertema *risiko habis masa sewa lahan*, video Reels *perbandingan suhu/suara kotak prefab vs BloxLab*, maupun *B2B outreach* ke operator resort—*Eyebrow*, *Headline*, dan *Sub-Headline* di layar pertama langsung menyambung konteks mereka tanpa jeda tebak-tebakan.
3. **Result-Oriented Form Framing (Micro-Conversion Hook):**
   - Alih-alih menggunakan form generik *"Contact Us"*, kartu form 3 fields diposisikan sebagai aset bernilai tinggi (**"Get Your 50-Day Site & Relocation Blueprint"** dengan tombol **"Check My Plot Feasibility →"**), meminimalkan gesekan psikologis bagi pemilik lahan dan operator *hospitality* yang masih pada tahap eksplorasi.
4. **Tight Vertical Pacing & Interactive Proof:**
   - Jarak antar-*section* rapat (`py-12` hingga `py-16`), terhubung oleh garis kisi arsitektur dan dua komponen interaktif (**Sanctuary Core Simulator** & **Contour Gallery**) untuk menjaga durasi baca $> 45\text{ detik}$.

### Primary Objective & Conversion
* **Primary Objective:** Mengumpulkan *qualified leads* dengan biaya per akuisisi efisien dari investor properti, pemilik lahan, pengembang *land lease*, dan operator *resort/glamping*.
* **Primary Conversion:** Pengunjung mengisi **3-Field Lead Consultation Form**:
  1. **Full Name**
  2. **WhatsApp Number**
  3. **Planned Scale** (`1 Unit`, `2–5 Units`, `6+ Units / Resort`)
* Setelah form berhasil dikirim ke Google Sheets, tampilkan **Thank You Pop-up** bergaya *frosted glass*.

---

## 2. Core Value Architecture: The Big 3 + Land & Execution Shields

### A. The Big 3 Value Propositions (Keunggulan Inti Produk)
1. **Sculptural Sanctuary Architecture (Desain Arsitektur Ikonik, Bukan Kotak Biasa)**
   * **Customer Pain:** Bangunan modular konvensional di pasaran berbentuk kotak kaku tanpa karakter arsitektur—merusak keindahan lanskap alami dan memaksa pemilik properti menjual harga sewa kamar di kelas bawah.
   * **BloxLab Solution:** Dirancang dengan proporsi geometris tajam, garis atap miring yang ikonik (*sculptural roofline*), fasad kayu hangat, dan bukaan kaca luas yang menyatu harmonis dengan alam—menciptakan daya tarik visual tinggi yang mendongkrak *Average Daily Rate* (ADR) dan tingkat okupansi.
2. **Superior Thermal Insulation (Insulasi Termal Maksimal)**
   * **Customer Pain:** Kabin prefabrikasi biasa menyerap dan memerangkap panas matahari tropis seperti oven, membuat ruangan gerah dan membebani biaya listrik pendingin ruangan (AC).
   * **BloxLab Solution:** Sistem selubung bangunan (*building envelope*) dengan insulasi termal berdensitas tinggi berlapis ganda pada dinding dan atap yang memblokir radiasi panas ekstrem—menjaga suhu interior tetap sejuk alami seperti *sanctuary* tropis.
3. **Architectural Soundproofing (Kedap Suara Tingkat Tinggi)**
   * **Customer Pain:** Dinding tipis dan atap logam standar menimbulkan suara bising yang memekakkan telinga saat hujan tropis turun atau angin kencang berhembus—merusak kualitas istirahat tamu.
   * **BloxLab Solution:** Perpaduan inti komposit peredam akustik (*acoustic-damped core*) pada struktur dinding/atap dan panel kaca *double-glazed* yang meredam kebisingan hujan maupun lingkungan luar secara drastis.

### B. Land Adaptability & 90% Relocatable Shield
* **Available on Every Contour:** Sistem struktur modular BloxLab dirancang untuk beradaptasi di hampir semua kondisi kontur tanpa merusak alam (*minimal ground disruption*)—mulai dari **Flat Land**, **Hillside Areas**, **Rice Field Surroundings**, **Mountain Locations**, hingga **Uneven Contours**.
* **100% Relocatable Asset (Up to 90% Investment Protected):** Menjawab ketakutan terbesar investor *land lease* (*"What happens if the lease ends?"*). Bangunan konvensional menjadi *total sunk cost* saat sewa lahan habis. Dengan sistem BloxLab, unit dapat diangkat menggunakan *crane*, dimuat ke truk *flatbed*, dan dipindahkan ke lokasi prima berikutnya—melindungi hingga **90% nilai investasi bangunan**.

### C. The Execution Guarantee: 50-Day Turnkey Deployment
* **Time = Money:** Konstruksi tradisional terjebak berbulan-bulan di lapangan (*stuck in the dirt*) akibat cuaca dan keterlambatan material, yang berarti hilangnya potensi *passive income*.
* **The 50-Day Guarantee:** BloxLab memproduksi unit secara presisi di workshop bersamaan dengan persiapan pondasi ringan di lahan, menjamin unit **siap beroperasi dalam 50 hari kalender**.

---

## 3. Design System, Motion Choreography & Visual Guardrails

### A. Brand Identity & Typography Logo Rules
* **Brand Name:** Selalu tulis sebagai **BloxLab** (huruf kapital pada `B` dan `L`).
* **Standalone Positioning:** Gunakan nama **BloxLab** secara mandiri tanpa embel-embel *"by Sajeeva"* atau *"by Sajeeva Land"* pada headline, navbar, maupun copy utama.
* **Inline Logo Integration:** Pada teks berukuran besar (*Hero Depth-Layered Display*, *Relocation Banner*, dan *Footer Wordmark*), gunakan komponen `<BloxLabInlineLogo />` yang menyatu secara organik sejajar dengan ketinggian karakter huruf besar.
* **Ecosystem Footer Rule:** Jika menampilkan informasi ekosistem di footer, cantumkan hanya **Sajeeva Land**, **Jeva Studio**, dan **Mukhā** (Lombok & Bali). **Dilarang keras memasukkan kata atau entitas "Vāsa Living".**

### B. Signature Visual & UI Architecture (Adaptasi Referensi Bauvorhaben)
Menggabungkan kesan **Futuristic Architectural Precision** (garis kisi tipis, angka *watermark* raksasa, tata letak presisi) dengan **Warm Atmospheric Sanctuary** (kabut pegunungan hijau-kelabu gelap, pencahayaan kaca interior berwarna *warm amber*, dan tekstur kayu hangat):

1. **Minimalist Transparent Top Header:** Logo arsitektur geometris **BloxLab** di kiri atas, navigation links bersih rata kanan (`The Dilemma`, `The Big 3`, `Terrain & Relocation`, `50-Day Guarantee`, `FAQ`) di atas latar transparan menyatu dengan langit/kabut foto hero.
2. **Depth-Layered Hero Showcase (3-Layer Composite):**
   - **Layer 1 (Background):** Lanskap tropis/pegunungan berkabut (*misty slate-forest atmosphere*).
   - **Layer 2 (Middle — Decorative `aria-hidden="true"`):** Tipografi Display raksasa **BloxLab** (`text-[clamp(4.5rem,13vw,11rem)]`) berwarna putih bersih dengan efek *depth masking* sehingga bagian bawah huruf tersembunyi secara alami di balik siluet atap kabin.
   - **Layer 3 (Foreground):** Visual 3D **Jeva Cabin** dengan pendaran cahaya interior *warm amber* (`#E88B4D`), dipadukan di bagian bawah dengan *Eyebrow*, semantic `<h1>` **"A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN."**, *Sub-Headline*, **3 Key Metric Pillars** berbingkai garis vertikal kiri (`50 Days` | `90%` | `100%`), serta **Frosted Glass 3-Field Form Card** yang langsung terlihat *above the fold*.
3. **Architectural Watermark Columns (`01`, `02`, `03`, `04`):** Pada bagian keunggulan produk (*The Big 3*) dan tahapan kerja (*50-Day Guarantee*), tampilkan angka/kata raksasa transparan (`rgba(255,255,255,0.05)`) di belakang judul setiap kolom, dipisahkan oleh garis vertikal tipis (`1px solid rgba(255,255,255,0.10)`).
4. **Dual-Button Architectural Hierarchy:**
   - **Primary CTA Button:** Persegi panjang tajam/sedikit membulat (`rounded-md` atau `rounded-lg`) berwarna **Misty Ice Blue / Crisp Slate White** (`#DCE6EC` / `#F8FAFC`) dengan teks gelap (`#111618`).
   - **Secondary / Outline Button:** Transparan berbingkai garis tipis (`border border-white/30 bg-white/5 backdrop-blur-md text-white`).
5. **4-Column Warm Interior & Terrain Gallery Strip:** Deretan kartu vertikal (*portrait cards*) dengan foto kabin di berbagai kontur dan pencahayaan interior hangat, dilengkapi gradien gelap di bagian bawah untuk teks judul dan deskripsi ringkas.

### C. Motion & Animation System (Terinspirasi Landing Page Mukhā)
Gunakan **Framer Motion** (atau CSS hardware-accelerated transitions `transform` & `opacity`) untuk menciptakan pengalaman eksplorasi yang hidup namun elegan (*luxury architectural pacing*):
* **Hero Depth Parallax (`useScroll` + `useTransform`):** Saat pengguna *scroll* ke bawah, teks raksasa **BloxLab** di Layer 2 bergeser vertikal lebih lambat daripada kabin di Layer 3, mempertegas ilusi ruang tiga dimensi.
* **Masked Architectural Text Reveal:** Setiap *Heading* (`H2`) muncul dari balik *clip-path* bawah (`y: 28 -> 0`, `opacity: 0 -> 1`, kurva *easing* `[0.22, 1, 0.36, 1]`, durasi `0.7s`).
* **Hairline Divider Draw:** Garis pemisah horizontal dan vertikal antar-kolom menggambar dirinya sendiri (`scaleX: 0 -> 1` atau `scaleY: 0 -> 1`) saat memasuki *viewport*.
* **Watermark Number Drift:** Angka latar belakang raksasa (`01`, `02`, `03`, `04`) bergerak horizontal/vertikal tipis saat di-*scroll* untuk memberi kedalaman visual.
* **Sanctuary Warm Glow & Glass Hover:** Kartu kaca dan kartu galeri memiliki efek *hover lift* halus (`-translate-y-1.5`) dengan pendaran *border* hangat (`rgba(232, 139, 77, 0.45)`).
* **Accessibility & Mobile Performance:** Menghormati `prefers-reduced-motion` dan menjaga seluruh animasi berjalan di 60fps tanpa *layout shift*.

### D. Color Tokens

| Elemen | Kode / Arah Warna | Fungsi Visual |
| :--- | :--- | :--- |
| **Canvas Primary** | `#111618` (Misty Slate Obsidian) | Latar belakang arsitektural gelap bernuansa alam berkabut. |
| **Canvas Secondary** | `#171E21` (Deep Forest Charcoal) | Variasi *section* bergantian dengan transisi mulus. |
| **Frosted Glass Surface** | `rgba(17, 22, 24, 0.65)` + `blur(16px)` | Kartu *lead form*, *interactive simulator*, dan *modal pop-up*. |
| **Primary CTA Surface** | `#DCE6EC` (Misty Ice / Crisp Light) | Tombol aksi utama dengan teks `#111618` yang kontras dan elegan. |
| **Sanctuary Warm Glow** | `#E88B4D` (Warm Interior Amber) | Pendaran cahaya interior kabin, garis aksen aktif, dan sorotan *sanctuary*. |
| **Tech Precision Accent** | `#5EEAD4` / `#38BDF8` (Soft Architectural Teal/Cyan) | Indikator teknis pada lapisan insulasi termal dan *soundproofing*. |
| **Watermark Typography** | `rgba(255, 255, 255, 0.05)` | Angka dan kata latar belakang raksasa pada kolom fitur & *timeline*. |
| **Hairline Border** | `rgba(255, 255, 255, 0.12)` | Garis kisi arsitektural pembagi kolom dan bingkai tombol sekunder. |

### E. Typography System
* **Display & Section Headings:** **Space Grotesk** atau **Plus Jakarta Sans** (Bold/SemiBold, *uppercase* untuk display & tajuk utama, *tight tracking* `-0.02em`, *line-height* `1.05`).
* **Body Copy:** **Inter** atau **DM Sans** (*line-height* `1.6`, nyaman dibaca di semua ukuran layar).
* **Micro Labels & Eyebrows:** **JetBrains Mono** (`11px–12px`, huruf kapital halus di atas tajuk utama).

---

## 4. Storytelling Page Structure & Website Copy

Susun halaman sebagai **single-page storytelling website** dengan urutan *chapter* berikut dan jarak vertikal yang rapat (`py-12` hingga `py-16` di desktop, `py-8` hingga `py-10` di mobile):

### A. Transparent Architectural Header (Sticky on Scroll)
* **Left Side:** Geometric Emblem + Wordmark **BloxLab**
* **Right Side:** Navigation Links (`The Dilemma` • `The Big 3` • `Terrain & Relocation` • `50-Day Guarantee` • `FAQ`) + Mobile Hamburger Menu pada layar kecil.

### B. Chapter 1: Depth-Layered Sanctuary Hero & 3-Field Glass Form
**Layout:** *Full-bleed atmospheric showcase* dengan siluet kabin **Jeva Cabin** menyala hangat di tengah kabut tropis:

* **Layered Background Display Text (Behind Cabin Roofline — Decorative `aria-hidden="true"`):**
  `[Inline Logo: BloxLab]` dalam ukuran monumental yang sebagian tertutup puncak atap kabin (*depth mask* + *scroll parallax*).
* **Left Lower Hero Content (3-Second Conversion & Message-Match Architecture):**
  * **Technical Eyebrow (JetBrains Mono):**
    `THERMAL-SHIELDED • SOUNDPROOF • RELOCATABLE ARCHITECTURE`
  * **Semantic Headline (`<h1>`):**
    `A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN.`
  * **Sub-Headline:**
    *Built for extreme tropical climates and leased land. **BloxLab** replaces slow concrete and boxy prefabs with sculptural architecture engineered for thermal comfort and acoustic silence—deployed in **50 days**, and **90% relocatable** whenever your next chapter begins.*
  * **Dual Action Buttons:**
    * Primary (`bg-[#DCE6EC] text-[#111618]`): `Explore Specs ↓` (*smooth scroll* ke Chapter 2)
    * Secondary (`border border-white/30 bg-white/5 backdrop-blur-md`): `50-Day Guarantee` (*smooth scroll* ke Chapter 5)
  * **3 Architectural Key Metrics (dengan garis vertikal tipis di kiri masing-masing angka):**
    * `50 Days` — *guaranteed deployment*
    * `90%` — *relocatable asset value*
    * `100%` — *thermal & acoustic shield*
* **Right Lower Elevated Frosted Glass Form Card (3 Fields Only — Visible Above the Fold):**
  * **Form Heading:** `Get Your 50-Day Site & Relocation Blueprint`
  * **Form Sub-text:** `Receive architectural floor plans, thermal/acoustic specs, and plot feasibility guidance.`
  * **Fields:**
    1. `Full Name` — Placeholder: `Enter your full name`
    2. `WhatsApp Number` — Placeholder: `+62 812 3456 7890`
    3. `Planned Scale` — Interactive Glass Pill Selector: `[ 1 Unit ]` `[ 2–5 Units ]` `[ 6+ Units / Resort ]`
  * **Submit Button (`bg-[#DCE6EC] text-[#111618]`):** `Check My Plot Feasibility →`
  * **Microcopy:** *Direct consultation with our architectural team. [Privacy Policy](#)*

### C. Chapter 2: The Investor & Landowner Reality (Empathy Storytelling)
**Spacing:** Rapat dengan Hero (`pt-12 pb-14`).
* **Eyebrow:** `What investors face`
* **Headline (H2):** `THE REALITY OF DEVELOPING LAND`
* **3-Column Architectural Grid (dengan garis pembatas tipis & animasi *stagger reveal*):**
  1. **COMPLEX TERRAIN:** Steep hills, rice fields, remote access, and uneven contours turn conventional concrete construction into months of weather delays and rising budgets.
  2. **BORING PREFAB BOXES:** Ordinary modular containers look like industrial boxes, trap tropical heat like ovens, and echo every raindrop—hurting guest reviews and nightly rates.
  3. **THE LAND LEASE TRAP:** *"What happens if the lease ends?"* With conventional permanent buildings, your entire capital becomes a total sunk cost the day your lease expires.

### D. Chapter 3: The Big 3 Solution --- Sanctuary Engineering (Watermark Columns)
**Spacing:** `py-14` — Mengadaptasi tata letak kolom dengan **angka watermark raksasa (`01`, `02`, `03`)** di latar belakang setiap keunggulan:
* **Eyebrow:** `What we engineer`
* **Headline (H2):** `THE BIG 3 OF SANCTUARY LIVING`
* **3 Watermark Columns (`01`, `02`, `03`):**
  * **Watermark `01` | SCULPTURAL ARCHITECTURE**
    *Designed by architects, not container box-makers. Iconic pitched rooflines, warm timber framing, and expansive glass blend into nature while commanding higher nightly rates.*
  * **Watermark `02` | THERMAL INSULATION**
    *Naturally cool under harsh tropical sun. Our multi-layer, high-density thermal envelope blocks radiant heat through walls and roofs—cutting AC energy consumption.*
  * **Watermark `03` | ACOUSTIC SOUNDPROOFING**
    *Unbroken silence, even in heavy tropical rain. Acoustic-damped composite panels and double-glazed glass seal out external noise to preserve pure tranquility.*
* **Interactive Sanctuary Core Simulator (Glass Toggle Bar di bawah 3 kolom):**
  * Switcher: `[ Standard Prefab Box ]` vs. `[ BloxLab Sanctuary Core ]`
  * Menampilkan perbandingan visual instan (*animated progress bars*) untuk **Indoor Heat Blocking**, **Rain & Noise Reduction**, dan **Architectural Guest Appeal**.

### E. Chapter 4: Built for Every Contour & 90% Relocatable Shield
**Spacing:** `py-14` — Mengadaptasi **4-Column Warm Portrait Gallery Strip** dengan tombol `90% Relocatable Shield ↓` + *Relocatable Investment Banner*.
* **Header Row:**
  * Left: Eyebrow `Terrain adaptability` + Headline `AVAILABLE ON EVERY CONTOUR`
  * Right: Outline Button `90% Relocatable Shield ↓`
* **4-Column Portrait Visual Cards (dengan efek *hover zoom & warm glow*):**
  1. **Hillside & Steep Slopes:** *Low-impact elevated structural footings that preserve natural slopes without massive concrete excavation.*
  2. **Rice Field Surroundings:** *Lightweight modular assembly designed for soft ground and sensitive agricultural landscapes.*
  3. **Mountain & Forest Retreats:** *Weather-sealed thermal and acoustic core built for cool nights and heavy mountain rain.*
  4. **Uneven & Remote Plots:** *Precision off-site fabrication transported in modules to hard-to-reach prime locations.*
* **Relocatable Investment Shield (Full-Width Frosted Glass Strip):**
  * **Headline (H3):** `[Inline Logo: BloxLab] Can Move. Up to 90% of Your Investment Stays Yours.`
  * **Copy:** *If your land lease expires or a prime new location opens up, your building doesn't become a sunk cost. Simply crane, load onto a flatbed truck, and relocate your unit to your next plot.*

### F. Chapter 5: The 50-Day Turnkey Deployment Guarantee (Watermark Steps)
**Spacing:** `py-14` — Mengadaptasi tata letak **Step-by-Step Order** dengan latar belakang foto kabin gelap berkabut dan angka *watermark* raksasa (`01`, `02`, `03`, `04`):
* **Eyebrow:** `Execution guarantee`
* **Headline (H2):** `50-DAY TURNKEY DEPLOYMENT`
* **4 Watermark Steps (dengan garis penghubung horizontal yang tergambar saat *scroll*):**
  1. **Watermark `01` | DAYS 01–15: DESIGN & SITE PREP**
     *Finalizing architectural layout while preparing low-impact foundations on your terrain in parallel.*
  2. **Watermark `02` | DAYS 16–35: PRECISION FABRICATION**
     *Building the structural frame, thermal insulation core, soundproofing, and warm timber finishes in our workshop.*
  3. **Watermark `03` | DAYS 36–45: DELIVERY & ASSEMBLY**
     *Transporting modules to your site—across hills or rice fields—and assembling the structure with precision.*
  4. **Watermark `04` | DAYS 46–50: GLAZING & HANDOVER**
     *Installing double-glazed glass, connecting MEP utilities, and handing over the keys ready for paying guests.*

### G. Chapter 6: FAQ Accordion (Objection Handling)
**Spacing:** `py-12`
1. **How is BloxLab different from ordinary prefabricated container or modular houses?**
   BloxLab rejects the "boring industrial box" approach. We combine iconic sculptural architecture with high-density thermal insulation and acoustic soundproofing—delivering the comfort and aesthetics of a luxury boutique villa.
2. **How does the 50-Day Deployment Guarantee work?**
   Because fabrication happens off-site in our controlled workshop while your land foundation is prepared simultaneously, weather delays are eliminated. Your unit is delivered, assembled, and ready to operate within 50 calendar days.
3. **Will the cabin stay cool and quiet during extreme tropical heat and heavy rain?**
   Yes. Our multi-layer thermal envelope blocks radiant heat from entering the cabin, while our acoustic-damped roof/wall core and double-glazed glass significantly muffle heavy tropical rain and outdoor noise.
4. **What happens if my land lease expires?**
   Unlike conventional concrete buildings that become a 100% sunk cost, BloxLab is engineered as a 100% relocatable modular system. You can transport the unit to a new plot and retain up to 90% of your building investment.
5. **Can BloxLab be installed on steep hills, rice fields, or uneven contours?**
   Yes. Our adaptive foundation system requires minimal ground disruption, allowing installation on hillsides, rice field edges, mountain slopes, and uneven terrain without heavy concrete excavation.

### H. Chapter 7: Final Conversion Section & Architectural Footer
**Spacing:** `py-12`
* **Final Conversion Bento (2-Column Glass & Slate Split):**
  * **Left Column:** Headline `READY TO BUILD YOUR SANCTUARY?`, sub-copy *Stop waiting for the perfect land. Build smarter, launch in 50 days, and protect up to 90% of your building investment.*, serta *3 Key Pillars* (`50 Days Launch`, `Thermal & Soundproof`, `90% Relocatable`).
  * **Right Column:** Replikasi ringkas kartu **3-Field Consultation Form** (`Full Name`, `WhatsApp Number`, `Planned Scale`) dengan tombol utama `Check My Plot Feasibility →`.
* **Clean Architectural Footer:**
  * **Left:** Logo **BloxLab** + teks ekosistem ringkas: *Part of the Sajeeva Land ecosystem (Jeva Studio • Mukhā) — Lombok & Bali.* **(Dilarang mencantumkan Vāsa Living)**.
  * **Center:** Navigation Links (`The Dilemma`, `The Big 3`, `Terrain & Relocation`, `50-Day Guarantee`, `FAQ`) & `Privacy Policy` modal trigger.
  * **Right:** Tombol kembali ke atas (`↑`) + Copyright `© 2026 BloxLab. All rights reserved.`

---

## 5. Multi-Device Responsive Design Strategy

1. **Desktop (`>= 1024px`):**
   * **Depth-Layered Hero:** Display text dekoratif raksasa **BloxLab** (`aria-hidden="true"`) berada tepat di belakang siluet atap kabin; di bagian bawah kiri terdapat *Eyebrow* + semantic `<h1>` **"A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN."** + *Sub-Headline* + 3 metrik vertikal, dan di bagian bawah kanan terdapat **3-Field Frosted Glass Form** yang utuh *above the fold*.
   * **Multi-Column Grids:** 3 kolom untuk *The Big 3* (`01–03`), 4 kolom untuk *Contour Gallery* dan *50-Day Deployment* (`01–04`).
2. **Tablet (`768px – 1023px`):**
   * Grid 2x2 untuk galeri kontur dan fase 50 hari; form terpusat rapi dengan tombol sentuh ergonomis.
3. **Mobile (`375px – 767px`):**
   * **Zero Horizontal Overflow:** Seluruh container menggunakan `overflow-x-hidden`.
   * **Mobile Depth Hero:** Teks **BloxLab** bertumpuk rapi di bagian atas langit berkabut di belakang atap kabin, diikuti foto kabin menyala hangat, *Eyebrow*, semantic `<h1>` **"A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN."**, *Sub-Headline*, 3 metrik ringkas (`50 Days` | `90%` | `100%`), dan langsung disambung oleh **3-Field Glass Form**.
   * **Target Sentuh Minimal:** Semua tombol dan *input field* memiliki tinggi minimal `44px`.
   * **GPU-Optimized Motion & Glass:** Menggunakan `backdrop-blur-md` (`12px`) pada mobile dan animasi berbasis `transform`/`opacity` agar *scrolling* tetap mulus 60fps.
   * **Sticky Mobile Bottom Quick-CTA:** Bar kaca tipis di bawah layar yang muncul saat user melewati Hero Form, berisi tombol `Check My Plot Feasibility` untuk kembali ke form kapan saja.

---

## 6. Functional Requirements & Scope Exclusions

### A. 3-Field Lead Consultation Form
* **Fields (Wajib Tepat 3):**
  1. `Full Name` (Required, min 2 karakter).
  2. `WhatsApp Number` (Required, format nomor telepon/WhatsApp valid).
  3. `Planned Scale` (Interactive Glass Pill Selector: `1 Unit`, `2–5 Units`, `6+ Units / Resort` — default `1 Unit`).
  * *Dilarang menambah field lain.*
* **Validation & States:**
  * Validasi *real-time* pada input kosong atau format nomor tidak valid.
  * Loading state (`Submitting Request...`) dan pencegahan *double submission*.
  * Pesan *error* yang jelas jika pengiriman gagal, memungkinkan user mencoba kembali tanpa kehilangan data yang sudah diketik.
  * **Thank You Pop-up** muncul **hanya** setelah integrasi mengembalikan status sukses.

**Thank You Pop-up Copy:**
* **Title:** `Your Sanctuary Journey Begins`
* **Message:** *Thank you! Our architectural specialist has received your inquiry and will send the BloxLab technical spec sheet & 50-day deployment roadmap to your WhatsApp shortly.*
* **Button:** `Done`

### B. Google Sheets Real-Time Integration
Setiap form submission otomatis masuk ke Google Sheets yang terhubung via Google Apps Script Web App:

| Column | Isi Data |
| :--- | :--- |
| `Timestamp` | Waktu submission otomatis |
| `Full Name` | Nama lengkap prospek |
| `WhatsApp Number` | Nomor WhatsApp prospek |
| `Planned Scale` | Pilihan skala unit (`1 Unit`, `2-5 Units`, `6+ Units / Resort`) |

* Simpan URL endpoint di environment variable (`VITE_GOOGLE_SCRIPT_URL` atau `NEXT_PUBLIC_GOOGLE_SCRIPT_URL`), jangan pernah *hardcode* credential sensitif di frontend.

### C. Privacy Policy Pop-up & Favicon
* **Privacy Policy:** Link ditempatkan tepat di bawah form dan di footer. Saat diklik, membuka *frosted glass modal* (dapat ditutup via tombol `X`, klik luar modal, atau tombol `Escape`).
* **Favicon:** Monogram geometris **B** atau siluet atap kabin BloxLab berwarna Warm Amber (`#E88B4D`) di atas latar Misty Obsidian (`#111618`).

**Draft Privacy Policy Copy:**
> **Privacy Policy --- BloxLab**
>
> We value your privacy. The information you submit through our consultation form—your Full Name, WhatsApp Number, and Planned Project Scale—is used solely by the BloxLab architectural team to respond to your inquiry, share technical specifications, and discuss project feasibility.
>
> We do not sell, rent, or distribute your personal information to third parties. By submitting this form, you consent to being contacted via WhatsApp by an authorized BloxLab representative regarding your project.

### D. Scope Exclusion --- Not Included for Now
* Google Tag Manager (GTM), Google Analytics 4 (GA4), Meta Pixel, atau Microsoft Clarity.
* Kalkulator harga pasti atau fitur *online payment checkout*.
* Testimonial fiktif, rating palsu, atau klaim angka proyek yang belum terverifikasi.
* Penyebutan kata/entitas **Vāsa Living** di bagian mana pun pada website.

---

## 7. Kiro AI Prompt Sequence (7-Step Execution Guide)

**Cara Penggunaan di Kiro:**
1. Simpan file ini di *root* folder proyek kamu (`~/Projects/bloxlab-landing/BloxLab_Master_Build_Brief.md`).
2. Di setiap langkah di bawah ini, sertakan referensi file dengan mengetik `#BloxLab_Master_Build_Brief.md` di kolom chat Kiro, lalu jalankan satu *step* per satu dan *review* hasilnya sebelum lanjut ke *step* berikutnya.

### Step 1 --- Build Depth-Layered Sanctuary Skeleton & Motion Foundation
```text
Referensi: #BloxLab_Master_Build_Brief.md

Saya ingin membangun high-converting landing page untuk BloxLab (standalone brand, tanpa embel-embel "by Sajeeva" pada judul/copy utama), sistem arsitektur modular prefabrikasi yang memadukan estetika Futuristic Architectural Precision dengan Warm Atmospheric Sanctuary (adaptasi gaya visual Bauvorhaben dengan koreografi animasi halus ala Mukhā).

Buat skeleton single-page landing website dengan alur storytelling yang rapat (tight vertical pacing, py-12 hingga py-16, tanpa ruang kosong berlebihan antar-section):
1. Transparent Minimalist Top Header (logo geometris BloxLab di kiri, menu link bersih di kanan)
2. Chapter 1: Depth-Layered Hero Section (3-layer composite: latar belakang lanskap berkabut #111618, teks dekoratif raksasa BloxLab dengan aria-hidden="true" di tengah yang sebagian tersembunyi di balik siluet atap kabin, serta siluet kabin menyala warm amber #E88B4D di depan; dilengkapi eyebrow teknis, semantic <h1> utama, sub-headline, 3 metrik vertikal di kiri bawah, dan 3-Field Frosted Glass Form di kanan bawah yang terlihat above the fold)
3. Chapter 2: The Investor & Landowner Reality (3-column architectural grid dengan garis pembatas tipis)
4. Chapter 3: The Big 3 Solution (3 kolom dengan angka watermark raksasa 01, 02, 03 di belakang teks + Interactive Toggle "Standard Prefab Box vs BloxLab Sanctuary Core")
5. Chapter 4: Built for Every Contour & 90% Relocatable Shield (4-column portrait gallery strip + banner relokasi 90%)
6. Chapter 5: The 50-Day Turnkey Deployment Guarantee (latar kabin gelap dengan 4 kolom tahapan kerja bernomor watermark 01, 02, 03, 04)
7. Chapter 6: FAQ Accordion
8. Chapter 7: Final Conversion Bento & Clean Architectural Footer

Visual & Motion Direction:
- Penulisan merek selalu BloxLab (B dan L besar). Siapkan komponen Inline Logo Wordmark BloxLab (<BloxLabInlineLogo />) untuk disisipkan menyatu di dalam teks headline besar.
- Gunakan Framer Motion untuk menyiapkan fondasi animasi halus: hero depth parallax saat scroll, masked text reveal pada heading, dan hairline divider draw.
- Latar belakang Misty Slate Obsidian (#111618) dan Deep Forest Charcoal (#171E21), tombol utama Misty Ice Light (#DCE6EC) dengan teks gelap (#111618), serta aksen Warm Interior Amber (#E88B4D).
- Jangan implementasikan GTM/GA4, jangan hubungkan Google Sheets dahulu, dan JANGAN mencantumkan "Vāsa Living".
```

### Step 2 --- Add Storytelling Copy, The Big 3 & 50-Day Guarantee
```text
Referensi: #BloxLab_Master_Build_Brief.md

Sekarang lengkapi seluruh section landing page BloxLab dengan copywriting berbasis storytelling dan message-match berdasarkan Bagian 4 pada master brief:

HERO SECTION:
- Depth-Layered Background Wordmark (aria-hidden="true"): [Inline Logo: BloxLab] (ukuran raksasa di belakang siluet atap kabin).
- Left Technical Eyebrow (JetBrains Mono): THERMAL-SHIELDED • SOUNDPROOF • RELOCATABLE ARCHITECTURE
- Left Semantic Headline (<h1>): A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN.
- Sub-Headline: "Built for extreme tropical climates and leased land. BloxLab replaces slow concrete and boxy prefabs with sculptural architecture engineered for thermal comfort and acoustic silence—deployed in 50 days, and 90% relocatable whenever your next chapter begins."
- Dual Buttons: "Explore Specs ↓" (primary light) & "50-Day Guarantee" (glass outline).
- 3 Architectural Key Metrics: "50 Days — guaranteed deployment" | "90% — relocatable asset value" | "100% — thermal & acoustic shield".
- Form (3 fields): Heading "Get Your 50-Day Site & Relocation Blueprint", fields: Full Name, WhatsApp Number, Planned Scale (pill selector: 1 Unit, 2–5 Units, 6+ Units / Resort). Button: "Check My Plot Feasibility →".

CHAPTER 2 (THE INVESTOR REALITY):
- Heading: THE REALITY OF DEVELOPING LAND
- 3 Columns: (1) COMPLEX TERRAIN (steep hills, rice fields, uneven contours), (2) BORING PREFAB BOXES (stifling heat, loud rain noise, ugly box shapes), (3) THE LAND LEASE TRAP (conventional buildings become a 100% sunk cost when the lease ends).

CHAPTER 3 (THE BIG 3 — WATERMARK COLUMNS 01, 02, 03):
- Heading: THE BIG 3 OF SANCTUARY LIVING
- 3 Watermark Columns:
  - 01 / SCULPTURAL ARCHITECTURE (Desain arsitektur ikonik oleh arsitek, bukan kotak kontainer biasa, mendongkrak daya tarik tamu & nightly rate).
  - 02 / THERMAL INSULATION (Insulasi termal berdensitas tinggi berlapis ganda yang menjaga kabin tetap sejuk di iklim tropis & hemat AC).
  - 03 / ACOUSTIC SOUNDPROOFING (Komposit peredam akustik & kaca double-glazed yang meredam suara hujan deras dan kebisingan luar).
- Interactive Sanctuary Core Simulator: "Standard Prefab Box" vs "BloxLab Sanctuary Core" dengan animated comparison bars.

CHAPTER 4 (CONTOUR ADAPTABILITY & 90% RELOCATABLE SHIELD):
- Heading: AVAILABLE ON EVERY CONTOUR
- 4 Portrait Visual Cards: Hillside & Steep Slopes, Rice Field Surroundings, Mountain & Forest Retreats, Uneven & Remote Plots.
- Relocation Banner: "[Inline Logo: BloxLab] Can Move. Up to 90% of Your Investment Stays Yours."

CHAPTER 5 (THE 50-DAY TURNKEY GUARANTEE — WATERMARK STEPS 01–04):
- Heading: 50-DAY TURNKEY DEPLOYMENT
- 4 Watermark Steps: 01 DAYS 01–15 (Design & Site Prep), 02 DAYS 16–35 (Precision Fabrication), 03 DAYS 36–45 (Delivery & Assembly), 04 DAYS 46–50 (Glazing & Handover).

CHAPTER 6 & 7:
- Lengkapi 5 item FAQ accordion, Final Conversion Bento ("READY TO BUILD YOUR SANCTUARY?"), dan Footer dengan ekosistem Sajeeva Land (Jeva Studio • Mukhā) — tanpa Vāsa Living.
```

### Step 3 --- Polish Mukhā-Style Animations, Sanctuary Glow & Multi-Device Responsiveness
```text
Referensi: #BloxLab_Master_Build_Brief.md

Lakukan refinement animasi (ala Mukhā) dan responsivitas multi-device (Desktop, Tablet, Mobile) pada landing page BloxLab:
1. Sempurnakan koreografi animasi:
   - Efek depth-parallax pada teks raksasa BloxLab di balik atap kabin saat halaman di-scroll.
   - Masked text reveal pada setiap H2 dan staggered fade-up pada kartu fitur.
   - Animasi garis hairline pembagi kolom yang menggambar diri saat masuk viewport, serta subtle drift pada angka watermark (01–04).
   - Efek hover lift dan pendaran border warm amber (#E88B4D) pada kartu galeri dan tombol.
   - Hormati prefers-reduced-motion untuk aksesibilitas.
2. Pastikan jarak antar-section rapat dan mengalir (py-12 hingga py-16 di desktop, py-8 hingga py-10 di mobile) tanpa ruang kosong berlebihan.
3. Khusus Mobile (<768px):
   - Tidak boleh ada horizontal scrolling.
   - Teks display BloxLab di hero bertumpuk rapi di balik atap kabin, diikuti foto kabin menyala hangat, eyebrow teknis, semantic <h1> "A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN.", sub-headline, 3 metrik ringkas, dan 3-Field Form tepat di bawahnya.
   - Tambahkan sticky bottom quick-CTA bar ("Check My Plot Feasibility") yang muncul saat user scroll melewati form.
   - Gunakan backdrop-blur-md agar performa scroll tetap 60fps dan target sentuh minimal 44px.
```

### Step 4 --- Implement 3-Field Lead Form & Thank You Pop-up
```text
Referensi: #BloxLab_Master_Build_Brief.md

Implementasikan fungsionalitas 3-Field Lead Consultation Form (baik pada Hero Section maupun Final Conversion Section):
1. Full Name (required, min 2 karakter)
2. WhatsApp Number (required, validasi digit nomor telepon)
3. Planned Scale (interactive pill selector: 1 Unit, 2–5 Units, 6+ Units / Resort)

Requirements:
- Validasi input yang jelas sebelum submit.
- Loading state pada tombol submit dan cegah double submission.
- Error state jika pengiriman gagal.
- Tampilkan Thank You Pop-up bergaya frosted glass HANYA setelah submission berhasil dikonfirmasi.

Thank You Pop-up:
- Title: Your Sanctuary Journey Begins
- Message: "Thank you! Our architectural specialist has received your inquiry and will send the BloxLab technical spec sheet & 50-day deployment roadmap to your WhatsApp shortly."
- Button: Done
```

### Step 5 --- Privacy Policy Pop-up & Custom Favicon
```text
Referensi: #BloxLab_Master_Build_Brief.md

Tambahkan Privacy Policy pop-up dan Favicon untuk BloxLab:

PRIVACY POLICY:
- Link Privacy Policy berada tepat di bawah tombol submit form dan di footer.
- Saat diklik, buka frosted glass modal tanpa berpindah halaman.
- Modal dapat ditutup melalui tombol close (X), klik area luar modal, dan tombol Escape.
- Responsif dan nyaman dibaca di mobile.

Gunakan copy berikut:
"Privacy Policy — BloxLab
We value your privacy. The information you submit through our consultation form—your Full Name, WhatsApp Number, and Planned Project Scale—is used solely by the BloxLab architectural team to respond to your inquiry, share technical specifications, and discuss project feasibility.
We do not sell, rent, or distribute your personal information to third parties. By submitting this form, you consent to being contacted via WhatsApp by an authorized BloxLab representative regarding your project."

FAVICON:
- Buat custom favicon SVG minimalis bergaya arsitektur BloxLab (siluet atap kabin geometris atau monogram B berwarna Warm Amber #E88B4D di atas latar #111618).
```

### Step 6 --- Connect Google Sheets Real-Time Integration
```text
Referensi: #BloxLab_Master_Build_Brief.md

Hubungkan 3-Field Lead Consultation Form BloxLab dengan Google Sheets secara real-time menggunakan Google Apps Script Web App:

Data yang dikirim:
- Timestamp
- Full Name
- WhatsApp Number
- Planned Scale

Requirements:
1. Setiap submission yang berhasil membuat row baru di Google Sheets.
2. Simpan endpoint URL melalui environment variable (VITE_GOOGLE_SCRIPT_URL atau NEXT_PUBLIC_GOOGLE_SCRIPT_URL), jangan hardcode secret di frontend.
3. Tampilkan Thank You Pop-up hanya jika endpoint mengembalikan respons sukses.
4. Jika request gagal, tampilkan pesan error dan izinkan user mencoba kembali.
5. Jika endpoint belum saya masukkan, siapkan konfigurasi placeholder dan berikan langkah jelas cara menghubungkannya dengan Google Apps Script.
```

### Step 7 --- Final Quality Assurance (QA)
```text
Referensi: #BloxLab_Master_Build_Brief.md

Lakukan final quality assurance menyeluruh untuk landing page BloxLab:

[ ] Seluruh narasi utama (kontur lahan, 90% relocatable, 50-day guarantee, dan The Big 3: Sculptural Architecture, Thermal Insulation, Soundproofing) tersampaikan dengan alur storytelling yang kuat.
[ ] Hero section menampilkan formula konversi 3-detik & message-match: Eyebrow teknis ("THERMAL-SHIELDED • SOUNDPROOF • RELOCATABLE ARCHITECTURE"), semantic <h1> ("A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN."), dan Sub-Headline penjelas yang utuh above the fold, sementara teks dekoratif BloxLab memakai aria-hidden="true".
[ ] Penulisan merek selalu BloxLab (standalone, tanpa embel-embel "by Sajeeva"), dengan Inline Logo Wordmark BloxLab menyatu rapi di dalam headline besar dan depth-layered hero.
[ ] Tidak ada penyebutan "Vāsa Living" di bagian mana pun pada website.
[ ] Atmosfer visual Bauvorhaben (misty slate-obsidian canvas, depth-layered typography di balik atap kabin, warm amber interior glow, watermark numerals 01–04, dan 4-column portrait gallery) terimplementasi rapi.
[ ] Koreografi animasi ala Mukhā (depth parallax, masked text reveal, hairline draw, dan smooth hover transitions) berjalan mulus di 60fps.
[ ] Jarak antar-section rapat dan mengalir tanpa dead whitespace.
[ ] Form hanya memiliki 3 fields (Full Name, WhatsApp Number, Planned Scale) dengan validasi, loading state, dan anti-double submission.
[ ] Thank You Pop-up dan Privacy Policy modal berfungsi baik di desktop maupun mobile.
[ ] Custom favicon tampil pada browser tab.
[ ] Layout responsif sempurna di Desktop, Tablet, dan Mobile tanpa horizontal scrolling.
[ ] GTM dan GA4 tidak diimplementasikan.

Laporkan hasil pemeriksaan satu per satu dan perbaiki jika masih ada kekurangan.
```

---

## 8. Final Acceptance Checklist

| No. | Requirement | Status |
| :--- | :--- | :--- |
| 1 | Hero section menampilkan decorative depth-layered wordmark BloxLab (`aria-hidden`), eyebrow teknis, semantic `<h1>` *"A FUTURE SANCTUARY THAT NEVER LOCKS YOU IN."*, sub-headline & 3-field glass form | To test |
| 2 | Atmosfer visual Bauvorhaben (watermark numerals `01–04`, hairline grids & portrait gallery) teradaptasi rapi | To test |
| 3 | Animasi scroll-choreographed ala Mukhā (depth parallax, text reveal & hairline draw) berjalan mulus | To test |
| 4 | The Big 3 (*Sculptural Architecture*, *Thermal Insulation*, *Soundproofing*) menonjol dengan interactive simulator | To test |
| 5 | Narasi adaptasi kontur lahan, proteksi relokasi 90% & 50-Day Guarantee terintegrasi utuh | To test |
| 6 | Penulisan standalone **BloxLab** konsisten & bebas dari penyebutan *Vāsa Living* | To review |
| 7 | Form hanya memiliki 3 fields (*Full Name*, *WhatsApp Number*, *Planned Scale*) & terhubung ke Google Sheets | To test |
| 8 | Thank You Pop-up, Privacy Policy modal & custom favicon berfungsi | To test |
| 9 | Responsif optimal di Desktop, Tablet, dan Mobile (termasuk sticky mobile CTA) | To test |
| 10 | Tidak ada implementasi GTM dan GA4 | Confirm scope |