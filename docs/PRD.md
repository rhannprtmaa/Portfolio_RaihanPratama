# PRD — Portofolio Laode Raihan Pratama

**Produk** · rhannprtmaa, portofolio pribadi Software Engineer. Dokumen ini menjelaskan versi lokal yang menjadi dasar perombakan. Baca [handoff teknis](HANDOFF.md) untuk letak kode dan [changelog](CHANGELOG.md) untuk riwayatnya.

## Tujuan

Setiap kunjungan baru dimulai dengan nama Raihan dan sakelar oranye. Pengunjung menyalakan portofolio secara manual, lalu melihat peran, karya, dan cara menghubungi Raihan. Di Home, sakelar yang sama menampilkan atau menutup pita teknologi. Semua fungsi bisa diakses lewat keyboard.

| Pengunjung | Kebutuhan | Jalur utama |
| --- | --- | --- |
| Rekruter | Memahami peran, pengalaman, dan pendidikan | About Me → Experience → unduh CV |
| Calon klien atau kolaborator | Melihat hasil kerja dan menghubungi Raihan | Projects → detail proyek → Contact |
| Pengunjung yang ingin menjelajah | Mencoba sakelar dan menemukan karya | Power On → Home → pita teknologi → Services |
| Pengunjung yang kembali | Menuju bagian yang dicari | Tautan seperti `#projects` → Power On → Projects |

## Acuan visual

Untuk gerak, lihat [video pemilik](reference/2026-12-26%2014-51-51.mkv), terutama respons sakelar pada 00:06 dan peralihan pada 00:13–00:14. Bandingkan posisi sakelar [sebelum](reference/Screenshot%202026-12-26%20145059.png) dan [sesudah](reference/Screenshot%202026-12-26%20145109.png) ditekan. Portofolio Raihan memakai latar gelap dan tombol oranye di kedua posisi.

Tangkapan layar versi lokal berikut menjadi acuan warna, proporsi, dan keterbacaan. Ukuran gambar bisa berbeda dari ukuran viewport karena kepadatan piksel perangkat.

| Bagian | Acuan |
| --- | --- |
| Power On | [Standby](reference/scene-standby-1366.png) · [Saat disorot](reference/scene-hover-1366.png) · [Saat ditarik](reference/scene-drag-1366.png) · [HP](reference/scene-standby-390.png) |
| Home | [Desktop](reference/scene-home-1366.png) · [HP](reference/scene-home-390.png) |
| Pita teknologi | [Desktop](reference/scene-ribbons-1366.png) · [HP](reference/scene-ribbons-390.png) |
| Services | [Roda desktop](reference/scene-services-1366.png) · [Roda HP](reference/scene-services-390.png) |

### Identitas yang harus terasa setelah perombakan

- **Halaman utama.** Nama LAODE RAIHAN / PRATAMA dalam dua baris besar. Sakelar kapsul berisi tombol bulat oranye polos di bawah nama. Konsol genggam dan joystick muncul dari kedua sisi saat menyala.
- **Latar gelap.** Pertahankan arang kecokelatan sejak halaman mulai dimuat, termasuk saat pengaturan sistem terang. Teks utama berwarna krem. Di layar pembuka, `Software Engineer` tampil putih, kecil, dan mendatar dekat tepi bawah.
- **Aksen oranye.** Gunakan #ff751f pada pilihan aktif, tombol, dan sakelar. Gradien 125° bergerak dari #ffae5d melalui #ff751f ke #fc6415. Jaga kontras teks dengan warna gelap di atas oranye.
- **Tipografi.** Anton untuk nama besar dan judul padat, Plus Jakarta Sans untuk teks dan navigasi, JetBrains Mono untuk detail teknis. Pertahankan pita teks miring yang bergerak, ruang kosong yang cukup, dan bayangan yang memberi bobot pada objek.
- **Gerak.** Saat kursor mendekati sakelar, kapsul dan tombol membesar sedikit dengan aksen garis singkat. Saat ditekan, tombol terasa turun. Setelah pembukaan, huruf nama bergeser bergiliran dan pita masuk dari arah berlawanan. Posisi sakelar dan navigasi tetap sama di kedua tampilan.

### Ruang perubahan

Boleh merombak isi, urutan bagian, tata letak kartu, ilustrasi, ritme animasi, serta navigasi selama jalur utama tetap jelas. Ajukan perubahan konsep kepada pemilik jika ingin mengganti palet, sakelar, atau mekanisme roda.

## Power On dan pita teknologi

1. Setiap halaman baru dan muat ulang menampilkan standby dengan latar arang, nama redup, tombol di kiri, dan `Software Engineer` di bawah. Pengunjung menentukan kapan membuka situs. Tidak ada penanda sesi.
2. Geser tombol ke kanan. Jalur oranye terisi dan nama bertambah terang. Lepaskan setelah menempuh 55% lintasan untuk membuka portofolio. Tarikan pendek atau yang dibatalkan kembali ke awal. Klik, ketuk, Enter, dan Spasi juga membuka portofolio.
3. Selama sekitar 1,3 detik, tombol mencapai ujung kanan, pita melintas sekali, lalu tombol kembali ke kiri. Konsol, joystick, header, peran, ringkasan, dan aksi muncul. Gulir dan fokus ke konten lain tersedia sesudahnya.
4. Tautan seperti `#projects` menunggu Power On selesai lalu menuju tujuan. Dengan pengurangan gerak, konten langsung tersedia dan pita dapat ditampilkan dalam keadaan diam.
5. Setelah menyala, posisi kiri menampilkan profil Home dan posisi kanan menampilkan empat pita teknologi. Klik, ketuk, tekan Enter atau Spasi, atau seret ke arah seberang sejauh minimal 45% lintasan. Saat pita tampil, navigasi tetap aktif. Tautan dan tombol profil yang tersembunyi tidak menerima fokus.
6. Pita tetap tampil sampai sakelar diaktifkan lagi. Gulir vertikal, kunjungan ke bagian lain, dan kembali ke Home mempertahankan pilihan. Muat ulang mengulang alur dari awal.
7. Efek suara selalu aktif untuk interaksi yang didukung. Power On dan pergantian tampilan membunyikan sakelar sekali. Tarikan pendek atau batal kembali ke posisi awal tanpa bunyi. Header dan Services bebas dari kontrol suara dan tema.

## Isi dan fungsi

| Bagian | Perilaku yang perlu dijaga |
| --- | --- |
| Header | Logo kembali ke awal. Navigasi menandai bagian aktif, menyusut saat menggulir turun, dan muncul lagi saat menggulir naik. |
| Home | Nama, sakelar oranye, peran, ringkasan, Explore projects, Get in touch, dan Scroll to explore jika ruang cukup. Pita teknologi bergerak di belakang sakelar saat dipilih. |
| About Me | Foto, profil, keahlian, salin email, tautan sosial, kontak, dan CV teks yang dirakit dari data profil. |
| Experience & Education | Kartu bertumpuk di layar yang cukup besar. Indeks mengikuti posisi gulir. HP punya tombol untuk melompat ke entri. |
| Tools | Dua pita teknologi bergerak berlawanan arah. Memilih alat memperbarui detailnya. |
| Services | Roda vertikal dengan perspektif, sorotan oranye mendatar yang tetap di tengah, pratinjau dan aksi sesuai kategori. |
| Projects | Filter kategori, tampilan grid atau editorial sesuai ruang, enam proyek per halaman, opsi tampilkan semua. Detail menampilkan visual dan arsitektur, dengan navigasi antarproyek. |
| Collaborations | Daftar yang bisa disaring berdasarkan tahun, dengan akses ke proyek terkait. |
| Certificates & Achievements | Korsel dengan filter All, Achievements, Certificates. Geser atau pakai tombol untuk berpindah. |
| Penutup | Manifesto, potret, pita bergerak, nama rhannprtmaa, navigasi, kontak, dan tautan sosial. |
| Contact | Validasi nama, email, dan pesan. Penyerahan membuka aplikasi email melalui `mailto:`. |

### Services

Lima kategori berikut adalah pilihan pemilik. Pertahankan urutannya. Posisi awal adalah kategori ketiga. Roda berputar saat disorot, digeser, atau dikendalikan dengan tombol. Pilihan aktif, deskripsi, pratinjau, dan aksi harus selalu cocok.

| Kategori | Tujuan aksi utama |
| --- | --- |
| Work Experience | `#experience` |
| Project Experience | `#projects` |
| Organization & Volunteer | `#exp-03`, pengalaman mentoring yang tersedia saat ini |
| Achievements | `#certificates` dengan filter pencapaian |
| Certificates | `#certificates` dengan filter sertifikasi |

Pratinjau proyek membuka detailnya. Pratinjau pengalaman menuju entri terkait. Pratinjau kredensial membuka item yang dipilih. Jika mengganti data organisasi, gunakan pengalaman yang dikonfirmasi pemilik.

## Kriteria penerimaan

- Setiap muat ulang mengulang Power On, termasuk saat menggulir atau membuka tautan bagian. Konten yang masih tersembunyi tidak menerima fokus. Projects dan Contact bisa dibuka lewat keyboard maupun sentuhan.
- Saat profil dan pita saling bergantian, posisi kapsul tetap. Satu aktivasi mengubah tampilan sekali. Posisi tombol dan status sakelar untuk pembaca layar selalu sesuai setelah dilepas.
- Nama dan tombol utama terbaca. Di HP, usapan vertikal pada sakelar sesudah Power On menggulir halaman, pilihan panjang di Services muat, dan tidak ada gulir horizontal pada halaman.
- Dialog menahan fokus saat terbuka. Esc menutupnya dan fokus kembali ke tempat yang masuk akal. Pengurangan gerak tetap memungkinkan akses ke seluruh konten.
- Tautan, foto, CV, pengalaman, metrik, dan sertifikat diverifikasi pemilik sebelum publikasi. Lihat [catatan konten](HANDOFF.md#data-sebelum-publikasi).
