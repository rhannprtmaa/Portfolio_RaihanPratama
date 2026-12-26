# Changelog — rhannprtmaa

Catatan perubahan dari terbaru ke terlama. Tanggal pada bagian Git mengikuti riwayat commit. Bagian lokal merangkum pekerjaan setelah commit terakhir, termasuk eksperimen yang sudah diganti.

## Belum dirilis — versi lokal

Dasar `a34b220`. Versi aktif memakai Power On, sakelar oranye untuk pita teknologi, latar gelap, dan roda Services lima kategori. [Acuan visual](PRD.md#acuan-visual) · [Handoff](HANDOFF.md)

### 2026-12-26 · Sakelar Home dan pita teknologi

- Mempertahankan Power On manual setiap muat ulang. Mengganti petunjuk seret dengan `Software Engineer` berwarna putih di bagian bawah layar. Tombol kembali ke kiri saat pembukaan selesai.
- Memakai sakelar yang sama untuk menampilkan dan menutup empat pita teknologi. Huruf nama bergeser bergiliran dan pita masuk dari arah berlawanan. Posisi sakelar tetap. Gulir dan navigasi dalam halaman mempertahankan pilihan.
- Menambahkan respons saat kursor mendekati sakelar di layar pembuka dan Home. Kapsul dan tombol membesar sesaat dengan aksen garis. Ketukan setelah seretan ditangani saat jari diangkat untuk mencegah input terlewat atau diproses dua kali.
- Menetapkan latar arang hangat sejak pemuatan awal. Menghapus mode terang, penyimpanan preferensi, `ThemeContext`, pintasan tema, dan tombol SFX di header serta Services. Efek suara sakelar dan pilihan selalu aktif melalui `src/sounds.ts`.
- Menyesuaikan ukuran pita di HP dan jarak teks pada layar lebar. Memperbarui [PRD](PRD.md), [handoff](HANDOFF.md), [panduan kerja](../AGENTS.md), dan acuan visual lokal.

### Verifikasi sakelar Home

- `npm run lint`, `npm run build`, dan `git diff --check` berhasil. Vite masih memberi peringatan tentang `__dirname` di `vite.config.ts`.
- Menguji build di Chrome 159 pada 1366×768 dan simulasi HP 390×844, 320×568, serta 844×390. Delapan kombinasi ukuran dan pengaturan gerak lulus. Latar tetap gelap dengan preferensi sistem terang. Tidak ada galat konsol atau aset gagal dimuat pada alur utama.
- Memeriksa posisi sakelar, respons kursor, klik, ketuk, Enter, Spasi, seret dua arah, pembatalan, pergantian cepat, dan gulir vertikal dari sakelar. Memeriksa pemutaran kedua berkas audio dan memastikan tarikan batal tetap senyap.
- Menguji muat ulang di tengah intro dan halaman, rotasi, pengurangan gerak, tautan langsung ke enam tujuan, dekode gambar yang macet, dan pembatasan audio serta penyimpanan oleh browser.
- Memeriksa navigasi dari tampilan pita, fokus Contact, lima kategori dan pratinjau Services, filter kredensial, filter dan halaman proyek, tampilan arsitektur, serta perpindahan antarproyek.

## Riwayat perubahan lokal sebelumnya

### 2026-12-26 · Power On dengan dua tema (sudah diganti)

- Mengembalikan sakelar kapsul dengan tombol bulat oranye di bawah nama, sesuai acuan Home lama. Menghapus komponen resleting dan kedua SVG-nya.
- Menampilkan standby setiap kali dokumen dimuat. Tarik ke kanan dan lepas setelah 55% lintasan, klik, ketuk, atau tekan Enter atau Spasi untuk menyalakan portofolio. Nama bertambah terang dan jalur oranye terisi mengikuti tarikan.
- Memunculkan pita teknologi, konsol, joystick, header, dan informasi Home secara berurutan. Konten di bawah Home tersedia setelah pembukaan. Tautan bagian menunggu tahap ini selesai. Pengurangan gerak melewati intro.
- Mempertahankan tema tersimpan saat menyalakan portofolio. Setelah menyala, sakelar bisa digeser dua arah untuk melihat pratinjau dan mengubah tema. Ambang pergantian tema 45% lintasan. Pintasan header dan SFX tetap memakai `ThemeContext`.
- Menyesuaikan proporsi sakelar dan navigasi pada HP mendatar. Memperbarui [PRD](PRD.md), [handoff](HANDOFF.md), dan [panduan kerja](../AGENTS.md). Menyimpan enam acuan visual Power On dan Home di `docs/reference/`.

### Verifikasi Power On

- `npm run lint`, `npm run build`, dan `git diff --check` berhasil. Vite masih memperingatkan penggunaan `__dirname` di `vite.config.ts`.
- Menguji build di Chrome 159 pada desktop 1366×768 dan simulasi HP 390×844, 320×568, serta 844×390. Delapan kombinasi ukuran dan pengaturan gerak lulus pengujian kedua tema. Tidak ada galat konsol atau permintaan aset gagal pada alur tersebut.
- Memeriksa kunci gulir dan fokus, seret dengan mouse dan sentuhan, pembatalan, klik, ketuk, Enter, Spasi, pilihan tema, SFX, gulir dari atas sakelar, Contact, Projects, roda Services, dan kembali ke Home tanpa mengulang intro.
- Memeriksa muat ulang dari tengah halaman dan saat animasi berjalan, rotasi layar, perubahan pengaturan gerak, serta pemulihan tautan `#projects`, `#services`, `#experience`, `#exp-03`, `#about-dossier`, dan `#top`. Simulasi proses dekode gambar yang macet tetap mencapai bagian tujuan.

### 2026-12-26 · Home dan resleting tema (sudah diganti)

- Menghapus intro Rental PS 2003, tombol putar ulang, penanda sesi, transisi hati, aset rental dan Arcade Desk, serta tiga tangkapan layar rental. Tautan bagian tetap langsung membuka tujuan.
- Memasang resleting di antara dua baris nama. Saat tuas ditarik, nama merenggang dan pita teknologi memperlihatkan warna tema tujuan. Melepas tuas setelah menempuh 45% lintasan mengubah tema. Tarikan pendek dan gestur yang dibatalkan mengembalikan tuas.
- Menghubungkan klik, ketukan, Enter, Spasi, dan pintasan tema di header ke animasi yang sama. Saat pengurangan gerak aktif, tema langsung berganti. Pita besar tetap muncul saat menggulir di layar yang cukup tinggi.
- Menyamakan waktu perubahan warna nama dan latar saat resleting terbuka. Selama animasi resleting, kartu di bagian lain langsung memakai warna baru agar browser tidak perlu menganimasikan seluruh halaman.
- Menyesuaikan jarak konsol dan joystick dari nama serta memadatkan header dan Home di HP mendatar. Menyimpan empat acuan visual resleting di `docs/reference/`.

### Verifikasi resleting

- `npm run lint` dan `npm run build` berhasil. Peringatan kompatibilitas Vite terkait `__dirname` di `vite.config.ts` masih muncul.
- Menguji hasil build di Chrome pada 1366×768 dan simulasi HP 390×844, 320×568, serta 844×390. Delapan kombinasi ukuran dan pengaturan gerak lulus pengujian untuk kedua tema. Tidak ditemukan galat konsol, permintaan aset gagal, atau gulir horizontal pada alur yang diuji.
- Memeriksa seret dua arah, pembatalan sentuhan, tarikan pendek, klik, ketuk, keyboard, pintasan tema, gulir vertikal, SFX, muat ulang, Projects, Contact, dan roda Services. Memeriksa juga tautan langsung `#projects` dan `#services`.

### Intro Rental PS 2003 (sudah dihapus)

- Mengganti pembuka Arcade Desk dengan adegan dua anak bermain di rental. TV tabung memuat menu piksel Start, About me, Experience, Projects, dan Contact.
- Menambahkan ilustrasi sore dan malam dalam komposisi horizontal serta vertikal. Dua pemain, kabel, jempol, dan kipas punya lapisan terpisah. Ruang bergeser sedikit mengikuti gerak mouse.
- Menambahkan navigasi dengan panah, roda mouse, usapan, ketukan, dan dua stik di layar. Tombol SFX, tema, dan Skip tersedia di intro.
- Menghubungkan hati tengah dengan sakelar di Home. Start berlangsung sekitar 1,5 detik. Pilihan lain membuka bagian tujuan atau panel kontak.
- Menyimpan status intro per sesi tab. Tombol replay membuka intro lagi. Tautan dengan fragmen langsung membuka bagian yang diminta.
- Memperbaiki ketukan yang kadang hilang setelah usapan di HP. Menangani akhir sentuhan dan mencegah aksi ganda dari klik sintetis.
- Menyesuaikan jalur kabel, posisi pemain, dan transisi tema agar perubahan suasana saat intro tidak memicu animasi hero di belakang TV.

### Services dan kredensial

- Mengganti isi Services dengan Work Experience, Project Experience, Organization & Volunteer, Achievements, dan Certificates.
- Memulihkan gerakan roda tiga dimensi setelah percobaan daftar statis mengubah gaya yang disukai pemilik. Pilihan aktif berada di pita oranye yang tetap di tengah. Pratinjau dan aksi mengikuti kategori.
- Menghubungkan pratinjau ke pengalaman, detail proyek, atau kredensial terkait. Menambahkan filter All, Achievements, dan Certificates pada korsel.
- Menyesuaikan tautan footer dan penanda tiap pengalaman untuk mendukung lompatan ke entri yang sesuai.

### Identitas visual

- Mengubah aksen hijau ke oranye #ff751f dengan gradien hangat. Menyesuaikan sakelar, favicon, konsol genggam, dan joystick.
- Menyelaraskan tema terang dan gelap dengan krem serta arang kecokelatan. Mempertahankan nama besar, pita tipografi, dan sakelar polos.
- Mencoba intro Arcade Desk dengan kartu pemain, konsol genggam, dan joystick sebagai pintasan. Versi rental kemudian menggantikan adegan ini.

### Dokumentasi untuk OpenCode

- Menambahkan [PRD](PRD.md), [handoff](HANDOFF.md), changelog ini, dan [panduan agen](../AGENTS.md).
- Menyimpan tujuh tangkapan layar lokal di `docs/reference/` sebagai acuan untuk perombakan.
- Menandai tautan umum dan data yang masih perlu diperiksa pemilik sebelum publikasi.

### Verifikasi terakhir pada versi rental

- Pemeriksaan TypeScript dan build Vite berhasil. Vite menampilkan peringatan kompatibilitas mendatang terkait `__dirname`.
- Pengujian Chrome sebelumnya mencakup lima tujuan TV, keyboard, mouse, tema, SFX, replay, Skip, pengurangan gerak, dan tautan langsung.
- Setelah perbaikan sentuhan, pengujian Chrome dengan simulasi HP mencakup usapan lalu ketukan cepat, kedua stik, pergantian tema, SFX, serta muat ulang. Hasil ini berasal dari simulasi browser.
- Perubahan dokumentasi tidak mengubah kode situs.

## Riwayat Git

### 2026-12-25 · `a34b220`

Pembaruan visual retro, animasi saat menggulir, dan efek suara arcade. Versi ini menjadi dasar untuk perubahan lokal di atas.

### 2026-12-24 · `035e90c`

Inisialisasi aplikasi portofolio pribadi dengan gaya minimalis.

### 2026-12-24 · `9404ff2`

Commit awal repositori.
