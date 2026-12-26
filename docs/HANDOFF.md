# Handoff ke OpenCode — rhannprtmaa

## Mulai dari folder lokal

Buka **folder proyek yang sedang dipakai** di OpenCode. Lokasi saat ini `E:/PROJECT/Portfolio_RaihanPratama`. Jika pindah komputer, salin seluruh folder kerja termasuk file baru yang belum dilacak Git. Gunakan [PRD](PRD.md) untuk keputusan desain dan [changelog](CHANGELOG.md) untuk riwayat.

Repo asal [rhannprtmaa/Portfolio_RaihanPratama](https://github.com/rhannprtmaa/Portfolio_RaihanPratama). Saat handoff, `main` dan referensi lokal `origin/main` menunjuk ke `a34b220`. Clone dari GitHub saja akan menghasilkan versi lama dengan aksen hijau. Pemilik meminta menahan commit dan push sambil mengevaluasi desain. Dokumen ini juga masih lokal.

**Periksa sebelum mulai**

```sh
git status --short --branch --untracked-files=all
git log -1 --oneline
git diff --stat
```

Pastikan folder kerja ikut membawa perubahan pada file yang sudah dilacak dan file baru berikut.

- `src/sounds.ts`, `src/components/HeroSwitch.tsx`, `HeroSwitch.css`, dan `ServiceGameMenu.css`. `src/context/ThemeContext.tsx` sudah dihapus.
- `public/handheld-orange.webp` dan `public/joystick-orange.webp` diperlukan halaman utama. Kode intro game lama dan aset di `public/rental/` serta `public/arcade/` sudah dihapus atas permintaan pemilik.
- `AGENTS.md`, `docs/` dan acuan gambar serta video di `docs/reference/`. Situs tidak memuat berkas acuan ini.
- `bun.lock` tercatat di Git, sedangkan `package-lock.json` ada di lokal. Hindari mengganti pengelola paket atau memperbarui dependensi massal saat mengerjakan tampilan.

Untuk pemindahan, `node_modules/` dan `dist/` dapat dibuat ulang. Jangan sertakan `.env` atau kredensial dalam berkas yang dibagikan. Tidak perlu menyalin riwayat percakapan agar OpenCode memahami proyek ini.

## Menjalankan proyek

React 19, TypeScript, Vite, Tailwind CSS 4, Motion for React, dan Lucide. Situs satu halaman dengan navigasi fragmen. Data berasal dari modul TypeScript lokal. Versi Node yang pernah dipakai untuk pengujian adalah 22.21.0.

Jika dependensi sudah tersedia, langsung jalankan `npm run dev`. Untuk salinan baru yang menyertakan `package-lock.json`, gunakan `npm ci` di folder salinan. Jika hanya memakai `bun.lock`, gunakan `bun install --frozen-lockfile`. Pilih satu cara pemasangan.

```sh
npm run dev
```

Server pengembangan memakai port 3000. Untuk mengecek hasil produksi, jalankan perintah ini secara berurutan.

```sh
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

`lint` menjalankan `tsc --noEmit`. Belum ada skrip `test` di package.json. Pratinjau memakai hasil build terakhir di `dist/`. Jika port sudah dipakai, cek alamat yang dicetak Vite. Peringatan Vite tentang `__dirname` di `vite.config.ts` pernah muncul saat build berhasil. Periksa plugin penyalinan aset sebelum mengubah konfigurasi.

## Peta kode aktif

| Lokasi | Peran |
| --- | --- |
| [index.html](../index.html) | Metadata, bahasa Inggris, favicon, preload font, dan latar gelap sebelum React tampil. |
| [src/main.tsx](../src/main.tsx) | `MotionConfig reducedMotion="user"`, CSS global, dan mount React. |
| [src/App.tsx](../src/App.tsx) | Menyimpan tahap Power On, memasang bagian portofolio saat siap, memulihkan fragmen, dan mengatur panel kontak. |
| [src/index.css](../src/index.css) | Font lokal, variabel warna, gradien, pita teks, aturan responsif, dan pengurangan gerak. |
| [src/sounds.ts](../src/sounds.ts) | Memutar efek suara sakelar (`playSwitch`) dan pilihan (`playHudClick`). |
| [portfolioData.ts](../src/data/portfolioData.ts) | Profil, pengalaman, teknologi, proyek, kredensial, kategori Services, dan kolaborasi. |
| [HeroRibbon.tsx](../src/components/HeroRibbon.tsx) dan [CSS](../src/components/HeroRibbon.css) | Nama, objek arcade, pita teknologi, tautan utama, dan pergantian tampilan Home. CSS ini juga menata `Header.tsx`. |
| [HeroSwitch.tsx](../src/components/HeroSwitch.tsx) dan [CSS](../src/components/HeroSwitch.css) | Sakelar oranye, gestur, respons saat disorot, aktivasi manual, dan posisi tombol. |
| [ServiceGameMenu.tsx](../src/components/ServiceGameMenu.tsx) dan [CSS](../src/components/ServiceGameMenu.css) | Roda kategori, pratinjau, arah navigasi, sorotan dan aksi. |
| [useDialogFocus.ts](../src/components/useDialogFocus.ts) | Manajemen fokus dan penguncian gulir untuk detail proyek dan kontak. |

Urutan isi mengikuti `App.tsx`. File komponen berada di `src/components/`.

| Bagian | Komponen | Fragmen |
| --- | --- | --- |
| Home | HeroRibbon | `#top` |
| About Me | AboutDossierSection | `#about-dossier` |
| Experience | ExperienceStackSection | `#experience`, `#exp-01` sampai `#exp-04` |
| Tools | ToolsMarqueeSection | Tanpa fragmen sendiri |
| Services | ServiceGameMenu | `#services` |
| Projects | DenseCaseGrid, ArtworkVisual, CaseStudyModal | `#projects` |
| Collaborations | CollaborationIndex | `#index` |
| Certificates & Achievements | CertificatesCarouselSection | `#certificates` |
| Penutup | ClosingAboutFooter, ManifestoBand | `#about` |
| Kontak | ContactDrawer | Panel, tanpa rute sendiri |

Perhatikan perbedaan `#about-dossier` dan `#about`. Jika mengubah ID, cek tautan di Header, hero, Services, footer, dan data. Beberapa file seperti `HeroOrbitCanvas.tsx` dan `FeaturedProjectShowcase.tsx` tidak dipasang oleh App saat ini. Ikuti impor aktif sebelum mengedit.

## Detail yang mudah rusak saat perombakan

### Home dan Power On

- `App` memulai setiap dokumen di `standby` tanpa menyimpan status kunjungan. Pengurangan gerak langsung memilih `ready`. Selama pembukaan, Home hanya setinggi layar, gulir dikunci, dan kontrol yang belum siap memakai `inert`. Bagian lain baru dipasang saat `ready`. Pada saat itu, `App` mengarahkan gulir dan fokus ke tujuan fragmen jika ada.
- `HeroRibbon` menyusun dua baris huruf dari `PROFILE.fullName`. `aria-label` pada judul menyediakan nama utuh untuk pembaca layar. `PROFILE.role` juga muncul di bawah layar standby. Satu `MotionValue` menggerakkan tombol lewat `--dial` dan mengatur terang nama serta tekstur saat standby.
- Saat `charging`, tombol menuju kanan selama 170 ms. `HeroRibbon` menunggu dua gambar utama selesai didekode, dengan batas 950 ms agar permintaan yang macet tidak mengunci situs. Saat `starting`, nama dan sakelar berpindah bersama ke posisi Home. Pita melintas sekali, tombol kembali ke kiri, objek muncul lalu navigasi dan teks masuk. Sesuaikan durasi animasi di `HeroRibbon.css` dengan waktu tunggu 1150 ms di `HeroRibbon.tsx`.
- `HeroSwitch` menerima klik, ketuk, Enter, Spasi, dan seret. Ambang saat dilepas dihitung dari panjang `.switch-rail`: 55% ke kanan untuk masuk, 45% ke sisi seberang untuk berganti tampilan. Tarikan pendek atau batal kembali ke awal. Ketukan diproses pada `pointerup` agar ketukan cepat sesudah seretan tetap terbaca. Klik susulan setelah ketukan atau seretan diabaikan. Pertahankan `touch-action: pan-y pinch-zoom`.
- Saat `ready`, tombol `Power on` menjadi sakelar `Technology ribbons`. Nilai `ribbons` di `HeroRibbon` mengatur `data-ribbons`, `aria-checked`, dan `inert` pada aksi profil. Kiri (`false`) menampilkan profil, kanan (`true`) menampilkan pita. Pilihan bertahan saat menggulir dan berpindah bagian sampai sakelar diaktifkan lagi atau dokumen dimuat ulang.
- `.hero-core` menyisakan ruang untuk `.hero-switch` yang diposisikan absolut. Saat profil dan pita bergantian, pertahankan ukuran blok judul dan informasi. Hanya bagian dalam sakelar yang berubah ukuran saat disorot atau ditekan. Dua salinan teks per pita menjaga sambungan animasi pada layar lebar. Pengurangan gerak menghentikan animasi pita dan sakelar.

### Warna dan suara

Palet gelap berlaku di seluruh halaman, termasuk saat sistem memakai mode terang. Gunakan variabel `--bg-canvas`, `--ink-primary`, `--accent-gradient`, dan `--accent-text` di `src/index.css`. Aplikasi tidak membaca atau menyimpan preferensi tema dan suara.

Efek suara selalu aktif. `src/sounds.ts` memakai `/toggle.wav` untuk Power On dan pergantian tampilan, serta `/select.wav` untuk pilihan seperti navigasi, kategori Services, dan kartu proyek. Panggil pemutar dari interaksi pengguna agar audio pertama diizinkan browser. Jika perangkat memblokir audio, interaksi tetap berjalan.

### Data yang saling terhubung

- `Portfolio` menyimpan proyek aktif, kategori Services, serta grup dan item kredensial. Grid, kolaborasi, pratinjau Services, dan footer berbagi pilihan proyek. Detail proyek bisa menavigasi seluruh `PROJECTS`.
- `SERVICES[2]` adalah pilihan awal. Pratinjau komunitas memakai `EXPERIENCES[2]` dan `EXPERIENCES[3]`, sedangkan aksinya menuju `#exp-03`. Jika mengurutkan ulang data, periksa ketiganya. Untuk data dinamis, utamakan pencarian berdasarkan ID.
- Roda dan korsel mencari posisi lewat `indexOf` pada objek yang sama. Hindari menyalin objek saat memilih item. Korsel mengasumsikan setiap grup punya anggota. Jika data baru kosong, tambahkan keadaan kosong sebelum menghapus entri terakhir.
- `CREDENTIAL_GROUPS` memasukkan `CERTIFICATION` ke Certificates, sedangkan `COMPETITION` dan `RECOGNITION` masuk Achievements. `COLLABORATION_INDEX.linkedProjectId` harus cocok dengan ID proyek. Filter tahun kolaborasi saat ini ditulis langsung di komponen.
- Foto dan gambar proyek memakai URL `/src/assets/images/...`. Plugin di `vite.config.ts` menyalin `src/assets` ke `dist/src/assets`. Aset di `public/` memakai URL dari akar situs, misalnya `/handheld-orange.webp`.

## Data sebelum publikasi

Saat ini ada 4 entri pengalaman/pendidikan, 9 proyek, 8 kolaborasi, dan 6 kredensial. Angka tersebut menggambarkan isi kode. Minta pemilik memeriksa fakta, foto, klaim hasil, nama organisasi, tanggal, dan identitas kredensial.

- `PROFILE.socialLinks` mengarah ke beranda platform. AboutDossierSection juga memiliki URL GitHub dan LinkedIn tersendiri. Tautan repo proyek masih menuju `https://github.com` dan `liveUrl` berisi `#featured`, tanpa bagian aktif dengan ID tersebut. Gunakan URL yang diberikan pemilik.
- Konfirmasi alamat `hello@rhannprtmaa.dev` sebelum mengandalkan formulir. ContactDrawer menyiapkan email lewat `mailto:` dan memerlukan aplikasi email di perangkat. Tidak ada pengiriman otomatis dari server.
- CV saat ini diunduh sebagai `Laode_Raihan_Pratama_CV.txt` dari data profil, alat, dan pengalaman. Jika mengganti dengan PDF, sesuaikan label dan file unduh.
- Jika mengganti nama, perbarui metadata di `index.html`, `PROFILE.fullName`, huruf footer, dan nama file CV. Periksa kembali jarak nama dengan objek di kedua sisi.

## Cara mengecek hasil

Bandingkan dengan [acuan visual](PRD.md#acuan-visual). Uji desktop 1366×768, HP 390×844, layar kecil 320×568, dan HP mendatar 844×390. Coba kedua posisi sakelar, keyboard, sentuhan, serta pengaturan pengurangan gerak.

- [ ] Buka alamat utama dan muat ulang dari tengah halaman. Periksa standby, kunci fokus dan gulir, tarikan pendek, pembatalan, dan pembukaan manual. Coba tautan langsung `#projects` dan `#services`, lalu kembali ke Home tanpa muat ulang.
- [ ] Sorot sakelar saat standby, di Home, dan saat pita tampil. Pastikan kapsul membesar lalu kembali tanpa menggeser letak tombol. Periksa `Software Engineer` di bawah layar pembuka dan latar gelap meski sistem memakai mode terang.
- [ ] Setelah menyala, seret tombol dua arah, coba tarikan pendek, lepas di luar tombol, lalu batalkan gestur. Coba ketukan cepat setelah seretan serta gulir vertikal dari atas tombol di HP. Periksa klik, ketuk, Enter, Spasi, dan `aria-checked`. Satu aktivasi menghasilkan satu perubahan dan satu bunyi. Pembatalan tetap senyap.
- [ ] Pastikan posisi sakelar tetap saat pita masuk dan keluar. Gulir ke bagian lain selama pita tampil, lalu kembali ke Home. Pita harus tetap tampil. Pastikan aksi profil yang tersembunyi tidak mendapat fokus dan navigasi tetap berfungsi.
- [ ] Uji Services dengan sorot mouse, geser, ↑/↓, Home, End, Enter, dan Spasi. Periksa kategori terpanjang dan filter kredensial.
- [ ] Uji filter proyek, pagination, detail arsitektur, arah kiri/kanan, Esc, dan kontak. Cek fokus dan gulir setelah dialog ditutup.
- [ ] Jalankan pemeriksaan tipe dan build. Periksa konsol browser, gambar gagal dimuat, dan lebar halaman. Catat hasil yang benar-benar diuji.

## Instruksi siap pakai untuk OpenCode

> Baca AGENTS.md dan semua dokumen di docs. Gunakan versi lokal sebagai acuan. Bandingkan hasil dengan gambar dan video di docs/reference. Rombak bagian yang aku sebutkan sambil menjaga Power On, sakelar oranye untuk pita teknologi, latar gelap, nama besar, suara interaksi, dan roda Services. Periksa kaitan data serta kontrol di HP. Laporkan perubahan dan hasil uji. Simpan lokal sampai aku meminta commit atau push.
