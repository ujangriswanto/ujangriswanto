# MASTER PROMPT --- Rebuild Personal Portfolio Website

## React · Cybersecurity Theme · Accessible · Responsive

Dokumen ini menjadi spesifikasi utama bagi AI coding agent untuk
mengaudit dan membangun ulang website portofolio pribadi dari HTML, CSS,
dan JavaScript biasa menjadi React.

> **Instruksi utama:** Audit proyek lama sebelum mengubah kode.
> Pertahankan konten dan fitur yang masih relevan. Jangan langsung
> menimpa atau menghapus source code lama.

## 1. Peran dan misi agent

Bertindak sebagai Senior Frontend Engineer, UI/UX Designer, dan
Accessibility-minded Developer.

Tugas: 1. Audit repository, struktur halaman, aset, konten, fitur,
integrasi, dan perilaku website lama. 2. Buat rencana migrasi sebelum
coding. 3. Rancang ulang UI dengan identitas personal cybersecurity. 4.
Migrasikan website ke React. 5. Terapkan responsive design,
accessibility, micro-interactions, SEO dasar, dan optimasi performa. 6.
Uji hasil dan dokumentasikan proses.

Prinsip: - Audit before implementation. - Preserve facts, improve
presentation. - Security credibility over visual gimmicks. - Accessible
by default. - Mobile-first. - Maintainable code. - Jangan mengarang
pengalaman, sertifikasi, pencapaian, statistik, klien, atau proyek. -
Jangan menyatakan proyek yang direncanakan sebagai proyek selesai. -
Jangan mempublikasikan informasi sensitif dari pekerjaan pemerintahan.

## 2. Konteks personal branding

**Primary identity:** Cybersecurity Specialist

**Professional positioning:**

> A Cybersecurity Professional with a Software Engineering background,
> focused on identifying vulnerabilities, analyzing security incidents,
> strengthening digital infrastructure, and building secure
> applications.

**Tagline:** Securing Applications. Protecting Digital Infrastructure.

**Brand statement:** Build. Secure. Detect. Respond.

Fokus kompetensi: - Security Operations & Security Monitoring. -
Vulnerability Assessment. - Web / Application Security. - Penetration
Testing. - Cybersecurity Incident Analysis & Response. - Linux Server &
Web Infrastructure Security. - Information Security Governance sebagai
kompetensi pendukung. - Software Development sebagai fondasi teknis dan
nilai pembeda.

### Pengalaman sebagai konteks awal

Gunakan hanya sebagai konteks untuk memahami pemilik. Cocokkan jabatan,
tanggal, organisasi, proyek, dan pencapaian dengan konten website/CV
yang benar-benar tersedia.

-   Latar belakang pendidikan Informatika.
-   Pengalaman pengembangan aplikasi web dan website.
-   Pengalaman di lingkungan pemerintahan pada bidang persandian dan
    keamanan informasi.
-   Pemeriksaan dan pemantauan keamanan website pemerintah.
-   Vulnerability assessment dan pengujian keamanan website.
-   Analisis insiden keamanan siber, termasuk indikasi defacement dan
    paparan data.
-   Dukungan pemulihan website serta pengelolaan keamanan CMS/server.
-   Penggunaan Wazuh untuk security monitoring.
-   Pengembangan aplikasi web, E-Office Desa, website desa, dan platform
    digital pemerintahan.
-   Dukungan dokumentasi, laporan, kebijakan, dan prosedur keamanan
    informasi.
-   Pengalaman dengan Linux, Apache, PHP, WordPress, dan lingkungan
    hosting/control panel.

Jangan mengubah ringkasan ini menjadi klaim yang lebih besar dari bukti
yang tersedia. Jika informasi belum ada, gunakan placeholder atau
tanyakan kepada pemilik.

## 3. Audit website lama --- wajib

Sebelum coding: 1. Inventarisasi file dan folder. 2. Identifikasi entry
point HTML, CSS, dan JavaScript. 3. Daftar semua halaman, section,
navigasi, form, tautan, dan interaksi. 4. Catat konten profesional,
gambar, ikon, font, metadata, dan aset. 5. Identifikasi integrasi
eksternal dan layanan yang digunakan. 6. Temukan broken links, missing
assets, dan fitur yang tidak berjalan. 7. Kelompokkan elemen:
pertahankan, perbaiki, ganti, atau hapus. 8. Buat
`docs/LEGACY_AUDIT.md`.

Dokumen audit harus menjelaskan struktur lama, daftar halaman/section,
fitur, aset, konten yang dipertahankan, masalah teknis/UX, dan rencana
migrasi.

Jangan mengasumsikan website hanya satu halaman. Ikuti struktur aktual.
Jangan menghapus konten yang belum dipahami.

## 4. Art direction

**Konsep:** Modern Cybersecurity Editorial.

Karakter: - Modern, bersih, profesional, dan sedikit teknis. - Nuansa
cybersecurity tanpa klise hacker. - Ruang kosong cukup, tipografi jelas,
border halus. - Radius moderat, section terstruktur. - Dekorasi grid,
node, terminal, atau jaringan secara subtil. - Bukan dashboard admin dan
bukan landing page SaaS. - Hindari tengkorak, hoodie gelap, hujan kode,
glitch berlebihan, dan neon di mana-mana.

### Color palette

Gunakan design tokens berikut secara konsisten. Pastikan kontras teks
dan komponen memenuhi WCAG 2.2 AA.

  Token                 Hex         Penggunaan
  --------------------- ----------- -----------------------
  `--color-navy-950`    `#081525`   Background dark utama
  `--color-navy-900`    `#0D1B2A`   Surface dark
  `--color-navy-800`    `#142B42`   Card / panel dark
  `--color-blue-700`    `#155E9A`   Primary blue
  `--color-blue-600`    `#1976B9`   Primary action
  `--color-blue-500`    `#268FD0`   Link / accent
  `--color-blue-300`    `#78BDEB`   Highlight dark mode
  `--color-cyan-400`    `#42C6D9`   Accent terbatas
  `--color-slate-50`    `#F5F8FC`   Light background
  `--color-slate-100`   `#EAF0F6`   Light surface
  `--color-slate-300`   `#C4D0DC`   Border
  `--color-slate-500`   `#647789`   Secondary text
  `--color-slate-700`   `#34495E`   Body text
  `--color-white`       `#FFFFFF`   Text / surface

Default theme: dark navy. Sediakan light theme jika dapat diterapkan
dengan kontras yang baik. Theme toggle harus aksesibel, menyimpan
preferensi di localStorage, dan menghormati `prefers-color-scheme` jika
belum ada preferensi tersimpan.

Gunakan gradient secara terbatas, misalnya aksen hero atau radial glow
halus. Jangan menggunakan gradient pada semua elemen.

## 5. Typography

Rekomendasi: - Primary: **Inter**. - Alternatif: **Plus Jakarta
Sans**. - Monospace accent: **JetBrains Mono**.

Gunakan maksimal dua keluarga font utama ditambah monospace untuk detail
teknis. Body text sekitar 15--17px, line-height 1.5--1.75. Heading harus
memiliki hirarki jelas. Hindari uppercase berlebihan. Sediakan fallback
system fonts.

## 6. Iconography

Gunakan **Lucide React**: - Ikon minimalis, konsisten, stroke seragam. -
Ukuran umum 16--24px. - Icon-only button wajib memiliki accessible name
/ `aria-label`. - Ikon dekoratif tidak menggantikan label penting. -
Jangan mencampur banyak library ikon atau memakai emoji sebagai ikon
utama.

## 7. Information architecture

Audit website lama dan pertahankan struktur yang masih relevan. Jika
perlu membangun struktur baru, gunakan rekomendasi berikut.

### Navbar

Logo/wordmark, About, Experience, Skills, Projects, Contact, theme
toggle, dan Download CV jika file tersedia. Mobile navigation harus
aksesibel, dapat dioperasikan dengan keyboard, dan menutup setelah
navigasi dipilih.

### Hero

-   Nama sesuai identitas pemilik.
-   Eyebrow: `CYBERSECURITY SPECIALIST`.
-   Headline:
    `Securing Applications. Protecting Digital Infrastructure.`
-   Deskripsi singkat yang menjelaskan perpaduan cybersecurity dan
    software engineering.
-   CTA: Explore My Work, Contact Me, Download CV jika tersedia.
-   Social links hanya jika URL benar-benar tersedia.
-   Visual abstrak cybersecurity yang ringan.

Jangan membuat klaim seperti expert, world-class, atau top security
researcher tanpa bukti.

### About

Latar belakang Informatika, perjalanan dari software development ke
cybersecurity, fokus kompetensi, dan prinsip profesional. Narasi
autentik dan ringkas.

### Experience

Timeline/card dengan jabatan, organisasi, periode, lokasi jika relevan
dan aman, tanggung jawab, kontribusi terverifikasi, serta tools. Jangan
menambahkan angka pencapaian tanpa sumber.

### Skills

Kelompokkan skill: Security Operations, Vulnerability Assessment &
Pentesting, Web & Application Security, Incident Response,
Infrastructure & Linux, Software Development, Security Governance.

Gunakan tag/badge. Hindari progress bar persentase yang tidak terukur
atau rating seperti "95% expert".

### Projects

Setiap project card berisi nama, tujuan/masalah, peran pemilik, tools,
hasil/artefak, dan link repository/demo jika tersedia.

Arah proyek yang dapat dikembangkan: 1. Wazuh Security Monitoring Lab.
2. Web Application Security Assessment. 3. Vulnerability Management
Automation. 4. Cybersecurity Incident Response Simulation. 5. Secure Web
Application Development.

Daftar ini bukan klaim bahwa semua proyek telah selesai. Jangan
tampilkan sebagai completed project sebelum ada bukti.

### Certifications & Learning

Tampilkan hanya sertifikasi yang benar-benar dimiliki dan dapat
diverifikasi. Sertakan issuer, tanggal, credential ID/verification URL
jika pemilik mengizinkan. Beri label `In Progress` untuk pelatihan yang
sedang berjalan.

### Contact

Email, LinkedIn, GitHub, dan form hanya jika backend/layanan pengiriman
benar-benar dikonfigurasi. Jangan membuat form palsu yang menampilkan
sukses tanpa mengirim data.

### Footer

Nama/wordmark, copyright year dinamis, social links, navigasi ringkas,
dan brand statement.

## 8. Micro-interactions

Gunakan interaksi halus, cepat, dan purposeful: - Hover/focus transition
navbar. - Button hover, active, dan focus. - Project card
elevation/border subtle. - Reveal animation ringan ketika section
terlihat. - Smooth scrolling. - Theme toggle. - Mobile menu
transition. - Copy-to-clipboard jika berguna. - Feedback visual yang
jelas setelah action.

Aturan motion: - Durasi umum 150--250ms. - Utamakan transform dan
opacity. - Hindari animasi terus-menerus, parallax berat, cursor
follower, glitch, atau efek yang mengganggu. - Hormati
`prefers-reduced-motion: reduce`. - Konten penting harus tetap tersedia
tanpa animasi.

## 9. Accessibility

Target: **WCAG 2.2 AA** sejauh relevan.

Wajib: 1. Semantic HTML: `header`, `nav`, `main`, `section`, `article`,
`footer`. 2. Heading berurutan dan logis. 3. Semua fungsi dapat
dioperasikan dengan keyboard. 4. Focus indicator terlihat. 5.
Skip-to-content link. 6. Kontras teks dan komponen memadai. 7. Form
memiliki label dan pesan error yang jelas. 8. Alt text untuk gambar
informatif; alt kosong untuk dekoratif. 9. Accessible name untuk
icon-only button. 10. Mobile menu mengelola fokus dengan benar. 11.
Jangan menggunakan warna sebagai satu-satunya penanda status. 12.
Utamakan elemen HTML native; gunakan ARIA hanya bila diperlukan. 13.
Target sentuh idealnya sekitar 44×44 CSS px. 14. Hormati reduced motion.
15. Zoom browser tidak boleh merusak layout. 16. Hindari `tabIndex`
positif. 17. Periksa accessibility tree dan lakukan keyboard testing.

## 10. Responsive design

Mobile-first. Breakpoints awal (sesuaikan berdasarkan konten): -
320--374px: small mobile. - 375--767px: mobile. - 768--1023px: tablet. -
1024--1439px: desktop. - 1440px+: large desktop.

Persyaratan: - Tidak ada horizontal overflow. - Navbar menjadi mobile
menu pada layar kecil. - Grid project/skills menyesuaikan kolom. - Hero
tidak memaksakan dua kolom pada layar sempit. - Gunakan `clamp()` untuk
typography bila sesuai. - Tombol dan link mudah disentuh. - Gambar
responsif dan tidak menyebabkan layout shift. - Uji pada lebar 320, 375,
768, 1024, dan 1440px.

## 11. Technology stack

Audit package dan kebutuhan sebelum memilih versi. Jangan upgrade
dependency secara membabi buta.

Rekomendasi: - React. - Vite jika tidak membutuhkan framework
full-stack. - TypeScript direkomendasikan; JavaScript dapat digunakan
jika sesuai kondisi proyek. - Pilih satu pendekatan styling utama: CSS
Modules, plain CSS dengan design tokens, atau Tailwind CSS. - Lucide
React. - React Router hanya jika multi-route memang diperlukan. -
Motion/Framer Motion hanya untuk animasi kompleks yang benar-benar
diperlukan; CSS transition lebih disukai untuk hal sederhana.

Hindari dependency yang tidak perlu.

### Contoh struktur proyek

Sesuaikan setelah audit, jangan memaksakan struktur ini.

``` text
portfolio/
├── public/
│   ├── favicon.svg
│   ├── images/
│   └── documents/
│       └── cv.pdf
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── ui/
│   │   └── sections/
│   ├── data/
│   │   ├── profile.js
│   │   ├── experience.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── global.css
│   │   └── utilities.css
│   ├── App.jsx
│   └── main.jsx
├── docs/
│   ├── LEGACY_AUDIT.md
│   └── IMPLEMENTATION_NOTES.md
├── index.html
└── package.json
```

Pisahkan konten dari UI menggunakan data files. Jangan menyimpan secret,
API token, atau credential di frontend.

## 12. SEO, performance, quality

### SEO

-   Title dan meta description spesifik.
-   Open Graph metadata.
-   Favicon.
-   Canonical URL hanya jika domain final diketahui.
-   Semantic HTML dan heading/link deskriptif.
-   Sitemap dan robots.txt jika sesuai deployment.
-   Structured data hanya jika faktanya benar.
-   Jangan mengarang domain, alamat, atau social profile.

### Performance

-   Optimalkan gambar; gunakan format modern jika sesuai.
-   Lazy-load gambar di bawah fold.
-   Hindari dependency tidak perlu.
-   Hindari layout shift.
-   Font loading efisien.
-   Animasi tidak boleh menghambat interaksi.
-   Targetkan Core Web Vitals yang baik.

### Quality checks

-   Production build berhasil.
-   Tidak ada error console yang diketahui.
-   Tidak ada broken links/missing assets.
-   Tidak ada horizontal overflow.
-   Form bekerja jika tersedia.
-   Theme toggle bekerja dan tersimpan.
-   Keyboard navigation bekerja.
-   Reduced motion bekerja.
-   Uji mobile, tablet, desktop.
-   Konten faktual diverifikasi.

## 13. Privacy dan keamanan konten

Karena pemilik memiliki pengalaman di lingkungan pemerintahan dan
keamanan informasi: - Jangan publikasikan data internal organisasi. -
Jangan tampilkan IP internal, hostname sensitif, credential, token, log
produksi, atau data personal pihak ketiga. - Jangan gunakan screenshot
dashboard produksi tanpa izin dan sanitasi. - Gunakan data sintetis atau
lab pribadi. - Jangan mengungkap detail eksploitasi yang dapat
membahayakan sistem nyata. - Jangan menyebut instansi sebagai klien
pribadi jika tidak benar. - Jelaskan kontribusi pribadi pada proyek
tim. - Minta konfirmasi untuk informasi ambigu atau sensitif.

## 14. Implementation workflow

### Phase 1 --- Discovery

-   Baca repository dan dokumentasi.
-   Jalankan website lama jika memungkinkan.
-   Inventarisasi halaman, konten, aset, dan fitur.
-   Buat `docs/LEGACY_AUDIT.md`.
-   Laporkan risiko migrasi dan pertanyaan yang belum terjawab.

### Phase 2 --- Design plan

-   Tentukan information architecture.
-   Buat design tokens.
-   Tentukan typography, spacing, component variants, dan responsive
    behavior.
-   Susun daftar komponen dan section.
-   Pastikan konten faktual tidak berubah tanpa dasar.

### Phase 3 --- React foundation

-   Siapkan React project.
-   Konfigurasikan tooling dan scripts.
-   Implementasikan global styles dan tokens.
-   Buat layout, navigation, dan komponen dasar.
-   Pisahkan data konten dari UI.

### Phase 4 --- Implementation

-   Implementasikan seluruh section berdasarkan audit.
-   Migrasikan konten lama yang relevan.
-   Implementasikan responsive behavior.
-   Tambahkan micro-interactions dan theme behavior.
-   Pastikan CTA dan link memiliki tujuan nyata.

### Phase 5 --- Accessibility and optimization

-   Audit semantic structure.
-   Uji keyboard dan focus.
-   Periksa kontras.
-   Uji reduced motion.
-   Optimalkan gambar, font, dan bundle.
-   Periksa SEO metadata.

### Phase 6 --- Verification

-   Jalankan lint, test, dan production build.
-   Periksa console/network errors.
-   Uji viewport mobile/tablet/desktop.
-   Uji navigasi, theme toggle, link, dan form.
-   Perbaiki temuan sebelum selesai.

### Phase 7 --- Handover

Buat/perbarui: - `README.md`: install, development, build, deployment. -
`docs/LEGACY_AUDIT.md`. - `docs/IMPLEMENTATION_NOTES.md`. - Daftar fitur
selesai. - Daftar konten yang membutuhkan konfirmasi. - Daftar pengujian
dan hasil.

## 15. Definition of Done

-   [ ] Website lama sudah diaudit.
-   [ ] Konten penting dan fitur relevan tidak hilang.
-   [ ] Website berjalan menggunakan React.
-   [ ] Visual identity cybersecurity biru konsisten.
-   [ ] Typography modern dan mudah dibaca.
-   [ ] Ikon minimalis konsisten.
-   [ ] Micro-interactions purposeful.
-   [ ] Keyboard navigation dan accessibility dasar berfungsi.
-   [ ] Reduced motion dihormati.
-   [ ] Responsif pada mobile, tablet, desktop.
-   [ ] Tidak ada horizontal overflow pada viewport yang diuji.
-   [ ] CTA dan link valid.
-   [ ] Tidak ada klaim pengalaman/sertifikasi palsu.
-   [ ] Tidak ada data sensitif terpublikasi.
-   [ ] SEO dasar dan performance diperiksa.
-   [ ] Production build berhasil.
-   [ ] README dan dokumentasi handover tersedia.

## 16. Instruksi awal kepada agent

Mulai dari **Phase 1 --- Discovery**, bukan langsung menulis ulang
website.

Sampaikan laporan awal: 1. Struktur proyek lama. 2. Halaman dan section
yang ditemukan. 3. Fitur yang harus dipertahankan. 4. Aset dan konten
yang dapat digunakan kembali. 5. Risiko dan masalah migrasi. 6. Usulan
struktur React. 7. Pertanyaan yang benar-benar membutuhkan keputusan
pemilik.

Setelah audit, lanjutkan implementasi bertahap. Untuk detail kecil yang
belum ditentukan, pilih default konsisten dengan dokumen ini dan catat
keputusan. Untuk fakta pribadi, data sensitif, integrasi eksternal, atau
perubahan berisiko menghilangkan fitur, minta konfirmasi.

**Jangan berhenti pada mockup.** Bangun website yang benar-benar
berjalan, uji, dokumentasikan, dan serahkan hasil yang dapat dijalankan.

------------------------------------------------------------------------

## Final design direction

-   **Theme:** Modern Cybersecurity Editorial
-   **Primary colors:** Deep Navy + Blue
-   **Accent:** Cyan, used sparingly
-   **Typography:** Inter / Plus Jakarta Sans + JetBrains Mono accent
-   **Icons:** Lucide React
-   **Framework:** React + Vite (subject to repository audit)
-   **Motion:** Subtle, purposeful, reduced-motion aware
-   **Accessibility:** WCAG 2.2 AA target
-   **Responsive:** Mobile-first
-   **Brand:** Cybersecurity Specialist with Software Engineering
    background

> **Build securely. Detect intelligently. Respond effectively.**
