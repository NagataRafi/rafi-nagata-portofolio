# Tahap 2: Desain Visual (UI System), Copywriting Final, & Arsitektur Teknis

**Status:** Disetujui — Final Tahap 2 (Revisi Terintegrasi)  
**Basis:** [docs/01-ux.md](./01-ux.md) (Final Tahap 1)  
**Arah Visual:** Dominan terang (*light mode*, bersih & ramah UMKM) dengan aksen teknis modern (tipografi presisi, grid halus, dan elemen monospace ala *engineering*).

---

## 1. Sistem Desain Visual (Design System)

### 1.1 Palet Warna (Dominan Terang + Aksen Teknis Modern)

Seluruh pasangan teks dan latar dirancang memenuhi standar kontras aksesibilitas **WCAG AA** agar tetap jelas dibaca di layar HP di luar ruangan.

| Token | Kode Hex | Penggunaan Utama |
| :--- | :--- | :--- |
| `--bg-page` | `#F8FAFC` | Latar belakang utama halaman (putih kebiruan lembut, tidak menyilaukan) |
| `--bg-surface` | `#FFFFFF` | Latar kartu paket, kartu karya, accordion FAQ, dan kartu form WA |
| `--bg-subtle` | `#F1F5F9` | Latar blok sekunder, badge netral, dan kotak placeholder berlabel |
| `--border-default` | `#E2E8F0` | Garis tepi kartu, pembatas section, dan input form |
| `--border-strong` | `#CBD5E1` | Garis tepi hover dan garis putus-putus (*dashed*) placeholder |
| `--text-primary` | `#0F172A` | Judul utama, harga, dan teks penting |
| `--text-secondary` | `#475569` | Paragraf penjelas, daftar fitur, subheadline, dan **teks kecil di latar `#F1F5F9`** (kontras 6.7:1 di `#F1F5F9`, 7.6:1 di `#FFFFFF`) |
| `--text-muted` | `#475569` *(di `#F1F5F9`)* / `#64748B` *(hanya teks ≥18px atau di `#FFFFFF`)* | Catatan kaki & teks bantuan (gunakan `#475569` di latar `#F1F5F9` agar lulus WCAG AA ≥4.5:1) |
| `--accent-primary` | `#2563EB` | Aksen teknis utama: tombol primer, strip **"Disarankan"**, *progress bar* form, border opsi terpilih (teks putih: 5.17:1) |
| `--accent-primary-hover` | `#1D4ED8` | State hover/active tombol primer (teks putih: 6.7:1) |
| `--accent-soft` | `#EFF6FF` | Latar tint lembut untuk badge teknis & opsi form yang sedang dipilih |
| `--accent-tech` | `#0F766E` | Teks aksen teknis (status/tag "Proyek Nyata" & aksen teal; kontras 5.5:1 di `#FFFFFF`, 5.3:1 di `#F8FAFC`) |
| `--wa-green` | `#15803D` | Khusus tombol konversi akhir **"Kirim ke WhatsApp"** (teks putih: 5.13:1, lulus WCAG AA) |
| `--wa-green-hover` | `#166534` | State hover tombol WhatsApp (teks putih: 7.13:1) |
| `--error` | `#DC2626` | Border dan pesan validasi form jika input wajib belum diisi (kontras 4.83:1 di `#FFFFFF`) |

**Verifikasi Kontras Pasangan Warna Utama (WCAG AA ≥ 4.5:1):**
- `#0F172A` di `#F8FAFC` = **17.1:1** (AAA)
- `#0F172A` di `#FFFFFF` = **17.8:1** (AAA)
- `#475569` di `#FFFFFF` = **7.58:1** (AAA)
- `#475569` di `#F1F5F9` = **6.70:1** (AA+)
- `#FFFFFF` di `#2563EB` = **5.17:1** (AA)
- `#FFFFFF` di `#15803D` = **5.13:1** (AA)
- `#FFFFFF` di `#166534` = **7.13:1** (AAA)
- `#0F766E` di `#FFFFFF` = **5.47:1** (AA)
- `#0F766E` di `#F0FDFA` = **5.28:1** (AA)
- `#DC2626` di `#FFFFFF` = **4.83:1** (AA)

**Sentuhan Teknis Modern (Ringan di HP):**
- Latar belakang Hero dan Section Form menggunakan pola titik halus (*dot grid* berbasis CSS radial-gradient, jarak 24px, warna `#CBD5E1` opacity 35%) — nol beban gambar/SVG besar, tetapi langsung memberi kesan rapi ala *engineering*.

### 1.2 Tipografi (Mobile-First)

- **Font Utama (UI & Heading):** `Plus Jakarta Sans` (Bobot: 500, 600, 700, 800) — sangat bersih, modern, dan optimal untuk keterbacaan Bahasa Indonesia.
- **Font Teknis (Aksen):** `JetBrains Mono` (Bobot: 500, 600) — dipakai selektif pada indikator form (`01 / 05`), badge huruf pilihan (`A`, `B`, `C`, `D`), tag karya (`PROYEK NYATA` / `CONTOH DEMO`), nomor alur kerja (`01`–`04`), dan kode `Ref:`.

| Elemen | Mobile (`360px+`) | Desktop (`1024px+`) | Line Height | Bobot |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 | `30px` (`1.875rem`) | `48px` (`3rem`) | `1.15` | 800 |
| Section H2 | `24px` (`1.5rem`) | `36px` (`2.25rem`) | `1.2` | 700 |
| Card Title H3 | `18px` (`1.125rem`) | `20px` (`1.25rem`) | `1.3` | 700 |
| Body Copy | `15px` (`0.9375rem`) | `16px` (`1rem`) | `1.6` | 400–500 |
| Harga Paket | `30px` (`1.875rem`) | `34px` (`2.125rem`) | `1.1` | 800 |
| Mono Label / Badge | `12px` (`0.75rem`) | `12px` (`0.75rem`) | `1.2` | 600 |

### 1.3 Tata Letak, Radius, & Elevasi

- **Lebar Maksimum Konten:** `1120px` (desktop), padding sisi `20px` (mobile) / `32px` (desktop).
- **Target Sentuh Minimum (Mobile):** Semua tombol, kartu opsi A–D, dan tab filter memiliki tinggi minimum `48px` agar nyaman disentuh 1 tangan di HP.
- **Border Radius:** Kartu besar `16px`, kartu opsi form & input `12px`, tombol `10px`, badge/pill `999px` (atau `6px` untuk tag monospace teknis).
- **Bayangan (*Shadow*):** Sangat tipis (`0 1px 3px rgba(15,23,42,0.06)`), kecuali kartu paket **Siap Online (Disarankan)** yang memakai elevasi lembut (`0 12px 28px -8px rgba(37,99,235,0.16)`).

---

## 2. Spesifikasi Komponen Kunci

### 2.1 Kartu Harga Gaya Google One
- **Tanpa toggle bulanan/tahunan** — di bawah harga tertulis jelas: `Sekali bayar`.
- **Desktop:** 3 kartu sejajar (`Basic` | `Siap Online` | `Max`), tinggi seragam, tombol CTA sejajar rata bawah.
- **Mobile:** Tersusun vertikal dengan urutan **`Siap Online (Disarankan)`** di posisi teratas agar langsung terlihat tanpa harus scroll panjang, diikuti `Basic` dan `Max`.
- **Penonjolan Kartu "Disarankan":** Strip atas biru penuh (`#2563EB`) bertuliskan `DISARANKAN`, border `2px solid #2563EB`, dan tombol primer penuh biru (`#2563EB`). Dua kartu lainnya memakai border `#E2E8F0` dan tombol outline/sekunder.
- **Blok Transparansi di Bawah 3 Kartu:** Kotak informasi ringan (`--bg-subtle`) menjelaskan:
  - *Domain `.com` gratis tahun pertama (paket Siap Online & Max). Perpanjangan tahun ke-2 ±Rp200.000–Rp250.000/tahun; hosting Cloudflare Pages tetap Rp0.*
  - *Pembayaran untuk semua paket: DP 50% di awal, pelunasan 50% setelah preview disetujui dan sebelum website dipublikasikan.*

### 2.2 Form WhatsApp 5 Langkah (Pola Interaksi Format Bureau)
- **Wadah:** Satu kartu terpusat (`max-width: 680px`), latar `#FFFFFF`, border `#E2E8F0`, radius `16px`.
- **Header Form:**
  - Kiri: Indikator langkah monospace `01 / 05`.
  - Kanan: Teks konteks singkat (misal: `Estimasi < 1 menit`).
  - Bawah header: *Progress bar* tipis tinggi `4px` (`#E2E8F0` dengan isi `#2563EB` yang bertransisi `200ms ease`).
- **Pilihan A–D (Langkah 1–4):**
  - 4 tombol kartu vertikal (di desktop bisa 1 kolom lega atau 2x2 untuk opsi pendek).
  - Setiap opsi memiliki kotak huruf `[A]` `[B]` `[C]` `[D]` (`JetBrains Mono`), label opsi, dan ikon centang di kanan saat aktif.
  - Pada **Langkah 02 (Paket)**, jika pengunjung datang dari klik tombol paket di atas, opsi terkait sudah dalam keadaan terpilih + badge biru kecil `Terpilih dari kartu paket`.
- **Navigasi Bawah:**
  - Kiri: Tombol teks `<- Kembali` (tersembunyi di Langkah 01).
  - Kanan: Tombol `Lanjut ->` (Langkah 01–04) atau tombol hijau `Kirim ke WhatsApp ->` (Langkah 05).
- **Layar Status / Fallback (Setelah Klik Kirim):**
  - Menggantikan isi form secara mulus tanpa reload halaman.
  - Menampilkan pratinjau pesan yang siap kirim, tombol `Buka WhatsApp Lagi`, tombol `Salin Teks Pesan`, tombol `Salin Nomor WA`, panduan singkat keluar dari *In-App Browser* TikTok/IG, serta tombol `Ubah Jawaban`.

### 2.3 Komponen Placeholder Berlabel Jelas (Sementara)
Sesuai keputusan Tahap 1, foto diri Rafi dan screenshot proyek IoT memakai placeholder yang **jujur, bersih, dan jelas** agar tidak terlihat seperti gambar rusak:
- Latar `#F1F5F9`, border `1.5px dashed #CBD5E1`, rasio aspek terkunci (`16:10` untuk screenshot proyek, `4:5` atau `1:1` untuk foto profil).
- Berisi ikon vektor sederhana + label monospace di tengah:
  - `[PLACEHOLDER: Screenshot Proyek IoT & Dashboard Monitoring]`
  - `[PLACEHOLDER: Foto Profil Rafi Nagata]`
- Dilengkapi komentar/konfigurasi jelas di kode nanti agar mudah diganti hanya dengan menaruh file gambar asli.

---

## 3. Copywriting Final (Siap Pakai)

### 3.1 Header (Sticky)
- **Brand Kiri:** `Rafi Nagata` + titik aksen biru kecil (`.`)
- **Navigasi Desktop:** `Karya` • `Paket` • `Alur Kerja` • `FAQ`
- **CTA Header:** `Pilih Paket` (Mobile) / `Konsultasi WA` (Desktop)

### 3.2 Hero Section
- **Badge Atas (Mono):** `JASA WEBSITE • MALANG & ONLINE SE-INDONESIA`
- **Headline (H1):** `Website Usaha Cepat & Rapi di HP, Sekali Bayar Mulai Rp250.000.`
- **Subheadline:** `Bantu usaha Anda tampil lebih terpercaya dan langsung ubah pengunjung dari iklan TikTok, Instagram, atau WhatsApp menjadi chat masuk.`
- **CTA Primer:** `Lihat Paket Harga`
- **CTA Sekunder:** `Lihat Contoh Karya`
- **3 Poin Ringkas di Bawah CTA:** `✓ Sekali bayar, DP 50% di awal` • `✓ Ringan dibuka di HP` • `✓ Langsung terhubung WhatsApp`
- **Visual Mockup Kanan/Bawah:** Pratinjau UI *lightweight* (dibangun dengan komponen HTML/CSS ringan, bukan gambar berat) yang menampilkan simulasi tampilan mobile landing page rapi dengan tombol WhatsApp.

### 3.3 Section Keunggulan (4 Kartu)
- **Judul Section:** `Dibuat untuk kebutuhan jualan di HP, bukan sekadar pajangan.`
  1. **Cepat Dibuka dari Iklan** — `Struktur halaman ringan agar tetap mulus saat dibuka di browser dalam aplikasi TikTok dan Instagram.`
  2. **Harga Jelas, Tanpa Biaya Tersembunyi** — `Cukup sekali bayar pembuatan dengan sistem DP 50%. Biaya perpanjangan domain tahun ke-2 dijelaskan sejak awal.`
  3. **Fokus Mengarahkan ke WhatsApp** — `Alur baca, pilihan paket, dan form konsultasi dirancang khusus agar calon pembeli cepat menghubungi Anda.`
  4. **Dikerjakan Langsung, Komunikasi Enak** — `Tanpa perantara. Anda berdiskusi langsung dengan pengembang dari awal sampai website online.`

### 3.4 Section Karya & Contoh Tampilan
- **Judul Section:** `Karya Nyata & Contoh Tampilan`
- **Subjudul:** `Transparan sejak awal: di bawah ini adalah proyek teknis yang pernah saya kerjakan dan contoh demo tampilan website untuk usaha.`
- **Tab Filter:** `Semua` | `Proyek Nyata` | `Contoh Demo`
- **Kartu 1 (`PROYEK NYATA`):**
  - Visual: `[PLACEHOLDER: Screenshot Proyek Monitoring Listrik Tiga Fasa]`
  - Judul: `Monitoring Listrik Tiga Fasa Gardu Distribusi 20 kV`
  - Deskripsi: `Proyek Tugas Akhir: node ESP32 + sensor PZEM-004T, LoRaWAN, gateway Raspberry Pi, dashboard Grafana.`
- **Kartu 2 (`CONTOH DEMO`):**
  - Visual: Preview interaktif mini / tampilan demo
  - Judul: `Demo Landing Page — Jasa Servis & Perawatan Lokal`
  - Deskripsi: `Simulasi halaman penawaran jasa dengan daftar layanan, estimasi harga transparan, lokasi Google Maps, dan tombol order WhatsApp.`
  - Tautan: `Lihat Preview Demo ->` *(membuka modal/halaman demo berlabel jelas "CONTOH DEMO")*
- **Kartu 3 (`CONTOH DEMO`):**
  - Visual: Preview interaktif mini / tampilan demo
  - Judul: `Demo Katalog & Profil — Kedai / Usaha Kuliner`
  - Deskripsi: `Simulasi website profil usaha dan katalog menu ringan yang nyaman dibuka dari link bio Instagram & TikTok.`
  - Tautan: `Lihat Preview Demo ->` *(membuka modal/halaman demo berlabel jelas "CONTOH DEMO")*

### 3.5 Section Paket & Harga (Gaya Google One)
- **Judul Section:** `Pilih Paket Sesuai Kebutuhan Anda`
- **Subjudul:** `Semua paket sekali bayar pembuatan. Pembayaran DP 50% di awal, pelunasan 50% setelah preview disetujui.`
- **Kartu 1 — Basic (`Rp250.000` / Sekali bayar)**
  - Ringkasan: `Cocok jika sudah punya domain/hosting sendiri atau butuh halaman cepat.`
  - Fitur:
    - `1 halaman landing page (maks. 5 section)`
    - `Tanpa domain & hosting (file siap pakai / subdomain sementara)`
    - `Desain rapi & cepat di HP (mobile-first)`
    - `Tombol langsung ke WhatsApp`
    - `Pratinjau link rapi saat dibagikan ke WA`
    - `1x revisi minor • Estimasi 2–3 hari kerja`
    - `Garansi perbaikan bug teknis 7 hari`
  - CTA: `Pilih Paket Basic`
- **Kartu 2 — Siap Online (`Rp600.000` / Sekali bayar) — Badge: `DISARANKAN`**
  - Ringkasan: `Pilihan paling pas untuk UMKM & jasa lokal yang ingin langsung online profesional.`
  - Fitur:
    - `1–3 halaman (atau 1 landing page lengkap 7–8 section)`
    - `Gratis tahun pertama: Domain .com + Hosting Cloudflare Pages & SSL`
    - `Form konsultasi otomatis masuk ke WhatsApp`
    - `Integrasi Google Maps & akun media sosial`
    - `Optimasi kecepatan HP & SEO dasar`
    - `Animasi (motion) halus & ringan di HP`
    - `2x revisi minor • Estimasi 4–5 hari kerja`
    - `Garansi perbaikan bug teknis 14 hari`
  - CTA: `Pilih Paket Siap Online`
- **Kartu 3 — Max (`Rp1.000.000` / Sekali bayar)**
  - Ringkasan: `Untuk usaha yang butuh halaman lebih lengkap, siap iklan, dan dibantu rawat.`
  - Fitur:
    - `Hingga 5 halaman (Beranda, Layanan, Katalog, Tentang, Kontak)`
    - `Gratis tahun pertama: Domain .com + Hosting Cloudflare Pages & SSL`
    - `Maintenance 3 bulan (maks. 2x update konten ringan/bulan)`
    - `Pemasangan Meta Pixel & TikTok Pixel (siap iklan)`
    - `Katalog produk/jasa terstruktur (maks. 15 item)`
    - `Bantu rapikan teks utama & halaman Kebijakan Privasi`
    - `3x revisi minor • Estimasi 6–8 hari kerja`
  - CTA: `Pilih Paket Max`
- **Catatan Transparansi di Bawah Kartu:**
  - `Info Perpanjangan: Domain .com gratis di tahun pertama (paket Siap Online & Max). Di tahun ke-2, perpanjangan domain hanya ±Rp200.000–Rp250.000/tahun karena hosting Cloudflare Pages tetap gratis.`
  - `Info Pembayaran: DP 50% di awal pengerjaan, pelunasan 50% setelah Anda menyetujui preview dan sebelum website dipublikasikan.`

### 3.6 Section Alur Pengerjaan (4 Langkah)
- **Judul Section:** `Alur Pengerjaan yang Jelas`
  - `01` **Konsultasi & DP 50%** — `Isi form singkat di bawah, diskusi kebutuhan via WhatsApp, lalu DP 50% untuk mulai pengerjaan.`
  - `02` **Kirim Materi** — `Kirim logo, foto, dan info usaha Anda. Jika belum lengkap, saya bantu susun struktur teksnya.`
  - `03` **Preview & Revisi** — `Anda menerima link preview untuk dicek langsung di HP, lalu ajukan revisi sesuai paket.`
  - `04` **Pelunasan & Online** — `Setelah preview disetujui, lakukan pelunasan 50% dan website langsung dipublikasikan.`

### 3.7 Section Tentang Saya
- **Visual:** `[PLACEHOLDER: Foto Profil Rafi Nagata]`
- **Judul:** `Halo, saya Rafi Nagata.`
- **Paragraf:** `Saya mahasiswa Teknik Telekomunikasi di Malang dengan pengalaman membangun proyek IoT dan dashboard monitoring. Latar belakang teknis ini membuat saya terbiasa membangun sistem yang rapi, cepat, dan stabil — bukan sekadar tampilan yang berat saat dibuka di HP.`
- **Paragraf 2:** `Melalui layanan ini, saya membantu pemilik UMKM, penyedia jasa, dan kreator memiliki website yang jujur, mudah dipahami pengunjung, dan siap dipakai untuk menerima pesanan lewat WhatsApp.`

### 3.8 Section FAQ (8 Item Accordion)
1. **Bagaimana sistem pembayarannya?**  
   `Untuk semua paket, pembayaran dilakukan dengan DP 50% di awal sebelum pengerjaan dimulai, dan pelunasan 50% setelah Anda menyetujui hasil preview serta sebelum website dipublikasikan.`
2. **Bagaimana jika saya membatalkan pesanan?**  
   `DP dikembalikan penuh jika pembatalan dilakukan sebelum pengerjaan dimulai. Setelah pengerjaan dimulai, DP tidak dapat dikembalikan.`
3. **Atas nama siapa domain didaftarkan?**  
   `Domain didaftarkan atas nama dan email Anda (klien), sehingga kepemilikan penuh domain berada di tangan Anda.`
4. **Tahun depan ada biaya apa saja?**  
   `Khusus paket Siap Online dan Max, domain .com gratis di tahun pertama. Mulai tahun ke-2, Anda hanya perlu memperpanjang domain sekitar Rp200.000–Rp250.000 per tahun. Hosting statis di Cloudflare Pages tetap gratis tanpa biaya bulanan.`
5. **Saya belum punya logo, foto bagus, atau teks rapi. Apakah tetap bisa pesan?**  
   `Bisa. Cukup ceritakan usaha dan layanan Anda lewat WhatsApp. Saya bantu susun struktur teks yang mudah dibaca, dan kita bisa pakai foto produk/usaha yang ada dulu (atau placeholder sementara hingga foto siap).`
6. **Apa saja yang termasuk dan tidak termasuk dalam maintenance paket Max?**  
   `Maintenance berlaku 3 bulan sejak website online, mencakup maksimal 2x update konten ringan per bulan (ganti teks, foto, harga, banner, atau nomor WA) serta pengecekan uptime/SSL. Tidak termasuk penambahan halaman baru, rombak layout total, atau fitur backend/login baru.`
7. **Berapa lama proses pengerjaannya?**  
   `Basic: 2–3 hari kerja, Siap Online: 4–5 hari kerja, Max: 6–8 hari kerja. Waktu dihitung sejak DP diterima dan materi utama lengkap.`
8. **Kalau ambil paket Basic, bagaimana cara menayangkannya?**  
   `Anda akan menerima file website siap pakai beserta panduan singkat pemasangan, atau bisa saya bantu tayangkan sementara di subdomain gratis sampai Anda siap membeli domain sendiri.`

### 3.9 Kebijakan Privasi & Banner Persetujuan Pixel (Opt-In Ketat)
- **Banner Persetujuan Cookie/Pixel:**
  - Teks: `Kami menggunakan Meta Pixel & TikTok Pixel untuk mengukur efektivitas iklan. Pixel hanya dimuat jika Anda menekan Terima.`
  - Dua tombol dengan tingkat kejelasan setara: **`Terima`** dan **`Tolak`** + tautan `Kebijakan Privasi`.
  - Jika pengunjung memilih **`Tolak`** atau belum memilih, skrip Pixel **tidak dimuat sama sekali**.
- **Modal Kebijakan Privasi:**
  1. **Pengelola:** Website ini dikelola oleh Rafi Nagata (Malang, Jawa Timur) dengan kontak WhatsApp `0838-3516-4798`.
  2. **Data Formulir Konsultasi:** Informasi yang Anda isi pada formulir (nama, nama usaha, dan pilihan kebutuhan) **tidak disimpan di server kami**. Data tersebut hanya diproses di browser Anda untuk menyusun pesan otomatis menuju aplikasi WhatsApp.
  3. **Cookie & Pixel Iklan:** Meta Pixel dan TikTok Pixel hanya diaktifkan setelah Anda memberikan persetujuan melalui tombol **Terima** pada banner persetujuan. Anda dapat menolak tanpa memengaruhi fungsi website.
  4. **Hak Pengunjung:** Anda dapat menghubungi kami melalui WhatsApp kapan saja untuk menanyakan atau meminta penghapusan riwayat percakapan terkait layanan kami.

---

## 4. Arsitektur Teknis (Rencana Implementasi Tahap 3)

### 4.1 Pilihan Tech Stack (Dioptimalkan untuk Cloudflare Pages & IAB HP)

- **Rekomendasi Utama:** **HTML5 Semantik + Tailwind CSS (via Vite build) + Vanilla JavaScript Modular (ES Modules)**
- **Alasan Pemilihan:**
  1. **Super Ringan di IAB TikTok/Instagram:** Tanpa *runtime framework* besar (React/Next.js tidak diperlukan untuk landing page statis 1 halaman), ukuran JS total bisa dijaga **< 10 KB gzipped** sehingga *First Contentful Paint* sangat cepat bahkan di jaringan 4G lemah.
  2. **Deploy Mulus ke Cloudflare Pages:** Hasil build (`dist/`) murni file statis (HTML, CSS terkompilasi, JS minimal), langsung kompatibel 100% dengan Cloudflare Pages (`Rp0/bulan`, bandwidth unlimited).
  3. **Motion 60fps & Aksesibel:** Animasi memakai CSS transitions + `IntersectionObserver` ringan (hanya properti `transform` & `opacity`), otomatis patuh pada `@media (prefers-reduced-motion: reduce)`.

### 4.2 Struktur Folder Rencana Tahap 3

```text
rafi-nagata-web/
├── docs/
│   ├── 01-ux.md
│   └── 02-ui-copy.md
├── public/
│   └── favicon.svg
├── src/
│   ├── config/
│   │   └── site.js          # Nomor WA, daftar paket, placeholder ID Meta/TikTok Pixel
│   ├── scripts/
│   │   ├── motion.js        # Reveal animasi ringan + prefers-reduced-motion
│   │   ├── portfolio.js     # Filter tab Karya & modal Preview Demo
│   │   ├── form-wa.js       # Logika form 5 langkah, pre-select paket, validasi, fallback WA
│   │   └── tracking.js      # Tangkap UTM -> Ref:, pemicu event Meta & TikTok Pixel (anti-duplikasi)
│   ├── styles/
│   │   └── main.css         # Token warna, pola dot-grid, gaya motion & reduced-motion
│   └── main.js              # Entry point
├── index.html               # Landing page utama + modal Kebijakan Privasi & Demo
├── package.json
└── .gitignore
```

### 4.3 Konfigurasi Pixel & UTM (Tanpa Hardcode Rahasia)
- ID **Meta Pixel** dan **TikTok Pixel** diletakkan di `src/config/site.js` dengan nilai awal kosong (`""`) — jika masih kosong, skrip pixel tidak menembak error apa pun dan tetap mencetak log event yang rapi di mode pengembangan agar mudah diuji sebelum ID iklan asli dimasukkan.
- Parameter UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`) otomatis diringkas menjadi 1 baris kode referensi di akhir pesan WhatsApp, misalnya:
  - `utm_source=tiktok&utm_content=vid1` -> `Ref: tiktok-vid1`
  - Jika tidak ada parameter UTM di URL -> baris `Ref:` tidak ditampilkan.
