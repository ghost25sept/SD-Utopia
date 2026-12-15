<div align="center">

# SD Utopia

**School Digital Operating System**

*Membangun ekosistem digital sekolah yang terhubung, tertata, aman, dan berkelanjutan.*

![Status](https://img.shields.io/badge/status-Fase%201%20%C2%B7%20fondasi%20(scaffold)-F5A524)
![Target](https://img.shields.io/badge/target-Sekolah%20Dasar%20Negeri-0B7A75)
![Arsitektur](https://img.shields.io/badge/arsitektur-hybrid%20cloud%20%2B%20local-12284C)

![Sampul presentasi SD Utopia](docs/presentasi/slides/01-sampul.png)

[📄 Presentasi (PDF)](docs/presentasi/SD-UTOPIA.pdf) · [📊 Presentasi (PPTX, dengan animasi)](docs/presentasi/SD-UTOPIA.pptx)

</div>

> **Catatan:** repositori ini adalah **demonstrasi publik** untuk sekolah dasar negeri hipotetis. Isinya dokumen konsep dan *scaffold* teknis Fase 1 (fondasi rekayasa). Repositori ini tidak terhubung dengan sekolah nyata dan **bukan** sistem informasi sekolah siap produksi. Gunakan **data sintetis saja**.

> Nama sebelumnya: **SDNOVA** · Nama terbaru: **SD Utopia**

## Daftar Isi

- [Ringkasan](#ringkasan)
- [Latar Belakang](#latar-belakang)
- [Target dan Asumsi](#target-dan-asumsi)
- [Ruang Lingkup Produk](#ruang-lingkup-produk)
- [Arsitektur Sistem](#arsitektur-sistem)
- [Arsitektur Teknologi](#arsitektur-teknologi)
- [Sinkronisasi Data](#sinkronisasi-data)
- [Keamanan dan Perlindungan Data](#keamanan-dan-perlindungan-data)
- [Rekomendasi Infrastruktur Server](#rekomendasi-infrastruktur-server)
- [Status Saat Ini](#status-saat-ini)
- [Struktur Workspace](#struktur-workspace)
- [Memulai Pengembangan Lokal](#memulai-pengembangan-lokal)
- [Batas Keamanan Penting](#batas-keamanan-penting)
- [Roadmap](#roadmap)
- [Dokumentasi](#dokumentasi)

## Ringkasan

SD Utopia adalah konsep **School Digital Operating System**: ekosistem digital terpadu untuk membantu sekolah mengelola kegiatan operasional, administrasi, akademik, serta komunikasi antara pihak sekolah dan orang tua siswa.

SD Utopia **bukan sekadar aplikasi pencatatan administrasi**. Sistem ini dirancang sebagai fondasi digital jangka panjang yang dapat dikembangkan secara bertahap sesuai kebutuhan sekolah.

**Tujuan utama:**

- Mempermudah pekerjaan administrasi sekolah.
- Menyatukan pengelolaan data dalam satu platform.
- Membantu guru dan tenaga administrasi bekerja lebih efisien.
- Mempermudah orang tua memperoleh informasi yang relevan.
- Menjaga keamanan dan kerahasiaan data siswa.
- Tetap dapat digunakan ketika koneksi internet mengalami gangguan.

## Latar Belakang

Dalam operasional sekolah, informasi sering tersebar di dokumen, spreadsheet, arsip fisik, dan aplikasi yang berbeda. Kondisi ini berpotensi menimbulkan:

| | Permasalahan | Dampak |
|---|---|---|
| A | **Pengelolaan data terpisah** | Data siswa, guru, kelas, dan tahun ajaran tersimpan di banyak tempat sehingga menyulitkan pencarian dan pembaruan. |
| B | **Proses administrasi manual** | Pencatatan, pencarian, rekapitulasi, dan penyusunan laporan berulang menyita waktu tenaga sekolah. |
| C | **Koordinasi informasi** | Penyampaian informasi kepada orang tua membutuhkan mekanisme yang lebih terstruktur. |
| D | **Keterbatasan akses** | Sekolah membutuhkan hak akses berbeda agar informasi internal tidak terbuka kepada pihak yang tidak berwenang. |

SD Utopia hadir sebagai peluang untuk membangun **satu sumber data operasional** yang lebih terorganisasi.

## Target dan Asumsi

| Aspek | Asumsi |
|---|---|
| Jenis sekolah | Sekolah Dasar Negeri |
| Estimasi jumlah siswa | 300–600 siswa |
| Koneksi internet | Tersedia, tetapi terkadang tidak stabil |
| Infrastruktur | Hybrid cloud + local |
| Pengguna internal | Guru dan administrator sekolah |
| Pengguna eksternal | Orang tua atau wali siswa |
| Akses internal | Melalui jaringan lokal sekolah |
| Akses eksternal | Melalui internet |

> ⚠️ Asumsi ini adalah dasar desain awal dan **harus divalidasi melalui survei kebutuhan sekolah** sebelum implementasi penuh.

## Ruang Lingkup Produk

SD Utopia dirancang sebagai satu ekosistem dengan beberapa kelompok modul yang dikembangkan bertahap.

| Fase | Nama | Modul |
|---|---|---|
| **1** | Core Administration | Autentikasi pengguna · Manajemen akun dan hak akses · Data siswa · Data guru · Manajemen kelas · Tahun ajaran dan semester · Profil sekolah · Dashboard administrasi · Audit aktivitas pengguna |
| **2** | Academic Management | Mata pelajaran · Jadwal pelajaran · Presensi siswa · Pengelolaan penilaian · Rekap nilai · Informasi perkembangan akademik |
| **3** | Parent & Student Portal | Akun orang tua dan siswa · Informasi kehadiran · Ringkasan perkembangan akademik · Informasi sekolah · Komunikasi sekolah dan orang tua |
| **4** | Analytics & Integration | Laporan lanjutan · Analisis data operasional · Ekspor laporan · Integrasi sistem eksternal (jika tersedia dan mendapat otorisasi resmi) |

Setiap fase harus memiliki **kriteria penerimaan dan pengujian** sebelum dinyatakan selesai.

## Arsitektur Sistem

Pendekatan **hybrid cloud + local**: server lokal menjadi pusat operasional internal sekolah, sedangkan cloud menyediakan layanan eksternal serta mendukung sinkronisasi dan backup.

![Slide arsitektur sistem](docs/presentasi/slides/02-arsitektur.png)

```mermaid
flowchart LR
    subgraph Sekolah["Jaringan lokal sekolah"]
        U["Administrator, Kepala sekolah, Guru"] --> L["Server lokal<br/>aplikasi + PostgreSQL"]
        L --> Q[("Antrean sinkronisasi<br/>Transactional Outbox")]
    end
    Q -- "API aman (HTTPS)" --> A["API eksternal"]
    subgraph Cloud["Cloud"]
        A --> P["Portal orang tua"]
        A --> B[("Backup terenkripsi")]
    end
    O["Orang tua / wali"] --> P
```

**Server lokal** (administrator, kepala sekolah, guru): menjalankan aplikasi operasional internal, menyimpan database utama, mengelola data administrasi, melayani LAN/Wi-Fi sekolah, dan menyimpan antrean perubahan yang menunggu sinkronisasi.

**Cloud**: portal orang tua, API eksternal yang aman, sinkronisasi data yang telah disetujui, dan backup terenkripsi. Cloud **tidak otomatis menerima seluruh database internal**. Hanya data minimum yang diperlukan dan telah disetujui yang boleh disinkronkan.

**Ketika internet terputus:**

1. Guru dan administrator tetap dapat menggunakan layanan lokal.
2. Sinkronisasi ke cloud berhenti sementara.
3. Perubahan lokal masuk antrean sinkronisasi.
4. Portal orang tua menampilkan data terakhir yang berhasil disinkronkan.
5. Sinkronisasi dilanjutkan ketika koneksi pulih.

**Batas keamanan:** database PostgreSQL lokal **tidak boleh dibuka langsung ke internet**. Akses eksternal harus melalui API yang diamankan dengan autentikasi, otorisasi, validasi, pembatasan akses, dan pencatatan aktivitas.

## Arsitektur Teknologi

Menggunakan pendekatan **Modular Monolith**: lebih sederhana untuk dikembangkan, diuji, dan dirawat pada tahap awal dibandingkan microservices.

| Kategori | Teknologi |
|---|---|
| Frontend | React, TypeScript, Vite, CSS Modules, CSS Variables |
| Backend | Node.js, Express, TypeScript, REST API |
| Database | PostgreSQL, Prisma ORM, Zod (validasi data) |
| Offline dan sinkronisasi | Progressive Web App (bertahap), IndexedDB (terbatas), Transactional Outbox, retry dan acknowledgment, conflict detection |
| Autentikasi dan keamanan | Argon2id, secure server-side sessions, HttpOnly cookies, perlindungan CSRF, rate limiting, backend authorization, audit logging |
| Testing | Vitest, Playwright |
| Deployment dan operasional | Docker Compose, GitHub, Ubuntu Server LTS |

## Sinkronisasi Data

Pola: **Local Primary → Cloud Receiver**. Server lokal menjadi sumber utama perubahan operasional, sementara cloud menerima data yang diizinkan untuk kebutuhan layanan eksternal.

```mermaid
sequenceDiagram
    participant L as Server lokal
    participant O as Outbox
    participant C as Cloud API
    L->>O: Catat perubahan (ID unik)
    O->>C: Kirim melalui API aman
    C->>C: Proses secara idempotent
    C-->>O: Acknowledgment
    Note over O,C: Gagal kirim → retry<br/>Konflik → ditandai untuk peninjauan
```

**Prinsip penting:**

- Tidak ada perubahan yang boleh hilang tanpa terdeteksi.
- Retry harus aman.
- Duplikasi permintaan harus ditangani.
- Konflik data sensitif **tidak boleh** diselesaikan dengan *last-write-wins* secara diam-diam.
- Status sinkronisasi harus dapat dipantau.

## Keamanan dan Perlindungan Data

Menerapkan prinsip **Privacy by Design** dan **Security by Design**.

- **Role-Based Access Control**: setiap pengguna hanya memperoleh akses sesuai kewenangannya. Peran: Administrator, Kepala sekolah, Guru, Orang tua atau wali, Siswa.
- **Data minimization**: hanya data yang benar-benar diperlukan yang dikumpulkan. Data sensitif seperti NIK, alamat rumah rinci, dan informasi kesehatan tidak dikumpulkan tanpa kebutuhan yang jelas dan dasar pemrosesan yang sah.
- **Kontrol keamanan**: password hashing Argon2id, session management, HttpOnly cookies, CSRF protection, rate limiting, input validation, backend authorization, audit logs, encrypted backup, session revocation.
- **Perlindungan data anak**, dengan memperhatikan:
  - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.
  - Ketentuan pemrosesan data pribadi anak.
  - Pembatasan akses informasi siswa.
  - Persetujuan atau dasar pemrosesan yang sesuai.
  - Retensi dan penghapusan data.
  - Pengamanan data selama penyimpanan dan transmisi.

> Selama pengembangan, gunakan **data sintetis atau data pengujian**, bukan data siswa sebenarnya.

## Rekomendasi Infrastruktur Server

Untuk estimasi 300–600 siswa, rekomendasi awal adalah **mini tower atau workstation server** dengan spesifikasi baseline:

| Komponen | Spesifikasi |
|---|---|
| CPU | Prosesor modern 6–8 core |
| RAM | 32 GB |
| Storage | 2 × 1 TB SSD, RAID 1 atau konfigurasi mirror jika didukung |
| Daya | UPS 1000–1500 VA |
| Sistem operasi | Ubuntu Server LTS |
| Deployment | Docker Compose |
| Jaringan | Gigabit Ethernet, router/firewall, Gigabit switch, access point sesuai kebutuhan sekolah |
| Backup | Backup eksternal terenkripsi, backup cloud terenkripsi, backup berversi, pengujian pemulihan berkala |

> **RAID bukan pengganti backup.** Spesifikasi ini masih baseline teknis. Pembelian perangkat harus didahului survei terhadap perangkat yang telah dimiliki sekolah, kondisi listrik, jaringan, jumlah akses serentak, anggaran, dan kemampuan dukungan teknis.

## Status Saat Ini

**Milestone P1: fondasi repositori dan rekayasa.** Ini adalah *scaffold*, bukan sistem sekolah yang dapat dideploy.

- Repositori bersifat **publik**. Gunakan data sintetis/demo saja dan jangan pernah meng-commit data siswa, orang tua, guru, atau sekolah yang sebenarnya.
- Autentikasi, otorisasi, sinkronisasi, dan tinjauan privasi tingkat produksi **belum** selesai.
- Fase 1 saat ini hanya fondasi rekayasa: belum ada alur kerja data siswa yang diimplementasikan.

## Struktur Workspace

| Folder | Isi |
|---|---|
| `apps/web` | Frontend React + TypeScript + Vite |
| `apps/api` | Backend Express + TypeScript |
| `packages/shared` | Kontrak dan utilitas bersama |
| `prisma` | Model data awal |
| `infrastructure/local` | Lingkungan pengembangan PostgreSQL lokal |
| `docs` | Keputusan produk dan rekayasa, serta presentasi konsep |

## Memulai Pengembangan Lokal

**Prasyarat:** Node.js 22 LTS (atau LTS lain yang kompatibel), npm 10+, dan Docker Desktop / Docker Engine dengan Compose.

1. Salin `.env.example` menjadi `.env`, lalu isi `SESSION_SECRET` yang kuat (khusus lokal).
2. Jalankan PostgreSQL: `docker compose -f infrastructure/local/docker-compose.yml up -d`
3. Pasang dependensi workspace: `npm install`
4. Generate Prisma client: `npm run db:generate`
5. Terapkan skema pengembangan: `npm run db:push`
6. Jalankan aplikasi: `npm run dev`

Frontend: <http://localhost:5173> · Health check API: <http://localhost:4000/health>

## Batas Keamanan Penting

Jangan memasukkan data asli siswa, orang tua, guru, NIK, alamat, kesehatan, atau data pribadi lain ke dalam *starter* ini. Gunakan data sintetis sampai autentikasi, otorisasi, kontrol privasi, backup, dan tinjauan keamanan selesai diimplementasikan.

## Roadmap

**Fase produk**

- [x] Dokumen konsep dan rencana pengembangan
- [ ] Survei kebutuhan dan validasi asumsi dengan sekolah
- [ ] **Fase 1**: Core Administration
- [ ] **Fase 2**: Academic Management
- [ ] **Fase 3**: Parent & Student Portal
- [ ] **Fase 4**: Analytics & Integration

**Milestone teknis Fase 1** (rincian di [`docs/PHASE-1-PLAN.md`](docs/PHASE-1-PLAN.md))

- [ ] **P1**: fondasi repositori dan rekayasa *(sedang berjalan)*
- [ ] **P2**: design system
- [ ] **P3**: fondasi database
- [ ] **P4**: autentikasi dan otorisasi
- [ ] **P5**: administrasi inti
- [ ] **P6**: dashboard dan audit
- [ ] **P7**: infrastruktur lokal dan sinkronisasi
- [ ] **P8**: pengujian dan release candidate

## Dokumentasi

| Berkas | Keterangan |
|---|---|
| [`docs/SRS.md`](docs/SRS.md) | Spesifikasi kebutuhan perangkat lunak |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Keputusan arsitektur (ADR) Fase 1 |
| [`docs/PHASE-1-PLAN.md`](docs/PHASE-1-PLAN.md) | Rencana Fase 1 (P1–P8) |
| [`docs/presentasi/SD-UTOPIA.pdf`](docs/presentasi/SD-UTOPIA.pdf) | Presentasi konsep lengkap (12 slide), bisa dibuka langsung di GitHub |
| [`docs/presentasi/SD-UTOPIA.pptx`](docs/presentasi/SD-UTOPIA.pptx) | Presentasi PowerPoint dengan animasi minimalis |
