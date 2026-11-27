# Laporan Praktikum Modul 5 - Aku Mw Magang

**Pemrograman Website 2026 | Kelompok B03**

| Identitas proyek | Keterangan |
| --- | --- |
| Nama aplikasi | Aku Mw Magang |
| Nama repository sesuai soal | pweb-react-p01-2026 |
| Bentuk aplikasi | Frontend React dengan TypeScript |
| Sumber lowongan | Remotive API dan 15 lowongan fallback lokal |
| Penyimpanan | localStorage pada browser |
| Fokus praktikum | State, props, hooks, immutable update, fetch, form, timer, dan derived state |

## Daftar isi

1. [Gambaran umum dan tujuan](#1-gambaran-umum-dan-tujuan)
2. [Fitur dan cakupan aplikasi](#2-fitur-dan-cakupan-aplikasi)
3. [Teknologi yang digunakan](#3-teknologi-yang-digunakan)
4. [Arsitektur dan struktur program](#4-arsitektur-dan-struktur-program)
5. [Perancangan model data](#5-perancangan-model-data)
6. [Dataset dan sumber lowongan](#6-dataset-dan-sumber-lowongan)
7. [Instalasi dan cara menjalankan](#7-instalasi-dan-cara-menjalankan)
8. [Pengelolaan state dan hooks](#8-pengelolaan-state-dan-hooks)
9. [Aturan bisnis dan state machine](#9-aturan-bisnis-dan-state-machine)
10. [Statistik dan pengolahan data](#10-statistik-dan-pengolahan-data)
11. [Skenario pengujian sesuai modul](#11-skenario-pengujian-sesuai-modul)
12. [Contoh perhitungan offer](#12-contoh-perhitungan-offer)
13. [Dokumentasi antarmuka](#13-dokumentasi-antarmuka)
14. [Panduan presentasi dan pembuktian kode](#14-panduan-presentasi-dan-pembuktian-kode)
15. [Command pemeriksaan](#15-command-pemeriksaan)
16. [Hasil pengujian dan analisis](#16-hasil-pengujian-dan-analisis)
17. [Penanganan kendala](#17-penanganan-kendala)
18. [Kesimpulan](#18-kesimpulan)

## 1. Gambaran umum dan tujuan

Aku Mw Magang membantu mahasiswa mengelola pencarian magang dari eksplorasi lowongan sampai penentuan tawaran. Data perusahaan, posisi, versi CV, jadwal interview, checklist, dan catatan disatukan sehingga proses seleksi dapat dipantau secara teratur.

Tujuan praktikum adalah membangun frontend React dengan tipe data yang jelas; menerapkan controlled form dan validasi; menggunakan hooks bawaan serta custom hooks; menjaga perubahan state secara immutable; mengelola request dan timer dengan cleanup; serta menghitung informasi turunan tanpa menyimpan hasil perhitungan sebagai state terpisah.

## 2. Fitur dan cakupan aplikasi

| No. | Fitur wajib | Implementasi |
| --- | --- | --- |
| 1 | Profil skill dan eksplorasi | Tambah/hapus skill, anti-duplikat, API/fallback, debounce, filter kategori, sorting, match score, missing skills, dan wishlist |
| 2 | Tambah lamaran manual | Form terkontrol, status WISHLIST/APPLIED, input CV/tanggal kondisional, validasi, dan auto-focus melalui ref |
| 3 | War Room | Daftar lamaran, filter gabungan, sorting, CV, checklist, match, ghosting, simulasi 15 hari, dan banner bentrok |
| 4 | Detail lamaran | Transisi status, checklist bertingkat, progress bar, riwayat otomatis, dan catatan manual |
| 5 | Latihan interview | Lima pertanyaan, countdown dua menit, Mulai/Jeda, Reset, soal berikutnya, dan cleanup interval |
| 6 | Undo dan persistensi | Pengembalian lamaran utuh dalam lima detik serta penyimpanan lamaran dan skill melalui custom hook |
| 7 | Statistik dan comparator | Lima kartu statistik, pemilihan dua offer, perbandingan gaji/mode/skill, skor berbobot, dan rekomendasi |

## 3. Teknologi yang digunakan

Versi terpasang berikut mengacu pada lockfile yang diperiksa.

| Teknologi | Versi | Fungsi |
| --- | --- | --- |
| React dan React DOM | 19.3.1 | Komponen, rendering, dan hooks |
| TypeScript | 7.0.2 | Pemeriksaan tipe; strict di konfigurasi aplikasi dan Vite |
| Vite | 8.3.8 | Development server dan bundling produksi |
| Plugin React untuk Vite | 6.3.0 | Integrasi React pada Vite |
| CSS | Native | Layout, warna status, responsivitas, dan tampilan komponen |
| Oxlint | 1.94.0 | Analisis statis source |
| Node.js / npm pada pengujian | 24.22.3 / 11.19.1 | Instalasi, pemeriksaan, dan build |

Dependency aplikasi hanya React dan React DOM. State, form, fetch, debounce, timer, serta localStorage ditangani melalui hooks bawaan dan custom hooks.

## 4. Arsitektur dan struktur program

`main.tsx` membuat React root dan memasang App di dalam StrictMode. App mengelola lamaran dan skill sebagai data utama, lalu meneruskan data serta callback melalui props ke komponen halaman. Explore meminta data melalui jobService; helper pada utils menghitung match, ghosting, dan konflik jadwal. Perubahan lamaran diteruskan kembali ke App dan disimpan oleh useLocalStorage.

| Lokasi | Tanggung jawab |
| --- | --- |
| `src/App.tsx` | Navigasi, state utama, tambah/hapus/Undo, dan banner konflik global |
| `src/components/` | Explore, Manual, Tracker, Detail, Timer, dan Stats |
| `src/hooks/` | useLocalStorage dan useDebounce generik |
| `src/services/jobService.ts` | Request Remotive serta fallback lokal |
| `src/types/model.ts` | Interface Application, Job, tipe status/mode, dan tabel transisi |
| `src/utils/rules.ts` | Helper match, ghosting, konflik, dan format tampilan |
| `public/magang-fallback.json` | Dataset 15 lowongan |
| `scripts/check-logic.mjs` | Pemeriksaan otomatis terhadap 17 kasus logika |
| `docs/test-results/` | Output pemeriksaan source dan helper |

## 5. Perancangan model data

Objek Application mewakili satu lamaran. Checklist dan activityLogs disimpan sebagai array di dalam lamaran agar setiap perubahan tetap terkait dengan pemiliknya.

| Field | Tipe pada implementasi | Fungsi |
| --- | --- | --- |
| id | string | Identitas unik dari crypto.randomUUID() |
| company, role | string | Identitas perusahaan dan posisi |
| workMode | Remote / Hybrid / Onsite | Mode kerja dan masukan comparator |
| status | Union tujuh status | Tahap proses seleksi |
| requiredSkills | string[] | Kebutuhan skill untuk match score |
| cvVersion, appliedDate | string | Versi CV dan tanggal pengiriman |
| interviewDateTime | string | Jadwal interview dengan input datetime-local |
| salaryOffer | number | Gaji/uang saku ketika OFFER |
| lastUpdatedAt | string ISO | Dasar perhitungan rawan ghosting |
| checklist | Array id, text, done | Persiapan lamaran |
| activityLogs | Array id, timestamp, message | Riwayat otomatis dan catatan |

Field yang belum digunakan diinisialisasi dengan string kosong atau salaryOffer 0. Validasi transisi menentukan kapan field tersebut wajib berisi nilai yang sah.

## 6. Dataset dan sumber lowongan

Endpoint utama mengikuti soal: `https://remotive.com/api/remote-jobs?category=software-dev&limit=30`. Field tags menjadi requiredSkills. Dataset fallback memiliki format objek jobs yang sama, dengan 15 lowongan fiktif dari berbagai kota dan kategori di Indonesia.

| Contoh lowongan lokal | Perusahaan | Required skills |
| --- | --- | --- |
| Frontend Intern | Nusantara Cloud | React, TypeScript, CSS, Docker |
| UI Engineer Intern | Lintas Digital | React, CSS, Figma |
| Data Analyst Intern | Kreasi Data | SQL, Excel, Python |
| Backend Intern | Ruang Teknologi | Node.js, SQL, Git |

Sumber awal adalah data lokal agar latihan dapat dimulai dengan dataset tetap. Pengguna dapat memilih Remotive API. useEffect membuat AbortController, menampilkan loading, memanggil service, lalu memperbarui hasil atau error. Cleanup membatalkan request saat sumber berubah atau komponen unmount. Tombol Coba lagi mengulang request, sedangkan Pakai data lokal mengganti sumber.

## 7. Instalasi dan cara menjalankan

Ekstrak ZIP, buka folder yang langsung berisi package.json, lalu jalankan pada terminal VS Code. Node.js 24 digunakan sebagai acuan lingkungan. Project menyediakan satu frontend mandiri.

```powershell
node -v
npm -v
npm ci
npm run dev
```

Buka alamat yang dicetak Vite, biasanya `http://localhost:5173/`. Biarkan terminal berjalan selama aplikasi dipakai. Pada penggunaan berikutnya cukup jalankan npm run dev. Hentikan server menggunakan Ctrl+C.

```powershell
npm run typecheck
npm run build
npm run preview
```

Build menghasilkan dist/. Preview memakai alamat yang dicetak terminal, biasanya port 4173. Langkah rinci Windows dan urutan demo tersedia pada [PANDUAN_RUN_DEMO.md](PANDUAN_RUN_DEMO.md).

## 8. Pengelolaan state dan hooks

| Hook | Penerapan |
| --- | --- |
| useState | Input form, halaman, filter, pilihan comparator, pertanyaan, dan countdown |
| useEffect | Fetch, penulisan localStorage, debounce, serta interval countdown |
| useRef | Mengakses form untuk fokus dan menyimpan ID timeout Undo |
| useLocalStorage<T> | Membaca JSON saat inisialisasi dan menyimpan perubahan state |
| useDebounce<T> | Menghasilkan keyword tertunda 400 ms dengan cleanup timeout |

Key `amu.applications.v1` menyimpan lamaran beserta checklist dan riwayat. Key `amu.skills.v1` menyimpan skill pengguna. Data mengikuti origin browser, sehingga hostname dan port yang sama diperlukan untuk melihat data yang sama.

Update checklist menggunakan spread, map, dan filter. Penambahan menghasilkan array baru; pencetangan membuat objek item baru; penghapusan memfilter array. Pendekatan ini menjaga immutable update sampai tingkat item.

## 9. Aturan bisnis dan state machine

| Status awal | Tujuan yang diizinkan |
| --- | --- |
| WISHLIST | APPLIED |
| APPLIED | SCREENING, REJECTED, GHOSTED |
| SCREENING | INTERVIEW, REJECTED, GHOSTED |
| INTERVIEW | OFFER, REJECTED, GHOSTED |
| GHOSTED | SCREENING |
| OFFER, REJECTED | Final |

Pasangan company dan role dinormalisasi memakai trim dan lowercase sebelum dibandingkan. Form manual memakai noValidate supaya validasi custom memeriksa input kosong dan duplikat melalui handler, lalu ref memfokuskan field pertama yang salah. APPLIED wajib memiliki CV dan tanggal; INTERVIEW wajib memiliki jadwal; OFFER wajib memiliki gaji positif dan mode kerja.

Ghosting berlaku hanya pada APPLIED/SCREENING ketika selisih waktu lebih dari 14 hari. Tombol Simulasi +15 hari memundurkan lastUpdatedAt. Bentrok berlaku untuk pasangan INTERVIEW dengan selisih absolut kurang dari 60 menit, dihitung dari seluruh data sebelum filter daftar.

Saat menghapus lamaran, App menyimpan objek lengkap untuk Undo. Timeout lima detik disimpan dalam ref. Penghapusan berikutnya membersihkan timeout sebelumnya agar toast terbaru memperoleh waktu penuh. Undo mengembalikan checklist dan activity log bersama objek lamaran terakhir.

## 10. Statistik dan pengolahan data

| Nilai | Rumus pada source |
| --- | --- |
| Skill match | round(jumlah skill cocok / total skill wajib x 100); 0 jika daftar kebutuhan kosong |
| Total lamaran | Jumlah seluruh lamaran, termasuk WISHLIST |
| Response rate | SCREENING/INTERVIEW/OFFER/REJECTED dibagi seluruh lamaran selain WISHLIST x 100 |
| Interview rate | Lamaran yang memiliki interviewDateTime dibagi seluruh lamaran selain WISHLIST x 100 |
| Rawan ghosting | Jumlah APPLIED/SCREENING dengan usia pembaruan lebih dari 14 hari |
| Total offer | Jumlah status OFFER |

PDF menentukan lima statistik tetapi tidak merinci formula response rate dan interview rate; rumus di atas menjelaskan pilihan source. Pencocokan skill mengabaikan kapital. Badge memakai hijau untuk skor minimal 70%, kuning 40-69%, dan merah di bawah 40%. Seluruh nilai dihitung sebagai derived state saat render.

## 11. Skenario pengujian sesuai modul

Tabel berikut memuat langkah dan hasil yang diharapkan untuk pengujian antarmuka. Detail input, urutan klik, dan persiapan data ada pada panduan demo.

| No. | Skenario | Langkah inti | Hasil yang diharapkan |
| --- | --- | --- | --- |
| 1 | Fetch dan offline | Pilih API, muat ulang, aktifkan Offline, lalu fallback | Loading, error, retry, dan daftar lokal tersedia |
| 2 | Skill match live | Tambah Docker pada tiga skill awal | Frontend Intern berubah 75% menjadi 100% |
| 3 | Debounce | Ketik keyword cepat | Filter berubah setelah jeda sekitar 400 ms |
| 4 | Duplikat dan focus | Simpan wishlist, lalu input company/role sama | Tombol disabled, duplikat ditolak, fokus ke field error |
| 5 | State machine | WISHLIST ke APPLIED, SCREENING, INTERVIEW | Tujuan sesuai aturan; input kondisional wajib diisi |
| 6 | Ghosting | Klik Simulasi +15 hari pada APPLIED | Badge muncul dan statistik bertambah |
| 7 | Bentrok | Dua interview berjarak 30 menit; ubah filter | Banner tetap terlihat saat daftar difilter |
| 8 | Checklist dan refresh | Tambah dua tugas, centang satu, refresh | Progress 1/2 dan data tetap tersimpan |
| 9 | Timer cleanup | Mulai, keluar detail, buka kembali | Timer berjalan normal dan interval lama berhenti |
| 10 | Undo dan comparator | Hapus/Undo, lalu siapkan dua OFFER | Objek kembali utuh dan skor berbobot ditampilkan |

## 12. Contoh perhitungan offer

Contoh ini memakai skill React, TypeScript, CSS, dan Docker. Gaji tertinggi dari dua offer menjadi pembagi normalisasi.

```text
Normalisasi gaji = gaji offer / gaji tertinggi x 100
Total = normalisasi gaji x 0,50 + skor mode x 0,25 + skill match x 0,25
Skor mode: Remote 100, Hybrid 75, Onsite 50
```

| Komponen | Nusantara Cloud | Lintas Digital |
| --- | --- | --- |
| Posisi | Frontend Intern | UI Engineer Intern |
| Gaji | Rp4.500.000 | Rp6.000.000 |
| Mode kerja | Hybrid | Remote |
| Match | 100% | 67% |
| Kontribusi gaji | 37,50 | 50,00 |
| Kontribusi mode | 18,75 | 25,00 |
| Kontribusi skill | 25,00 | 16,75 |
| Total sebelum pembulatan tampilan | 81,25 | 91,75 |
| Total satu desimal | 81,3 | 91,8 |

Lintas Digital memperoleh rekomendasi pada contoh ini. Angka merupakan hasil contoh perhitungan berdasarkan rumus source. Pemilihan dua offer lain atau perubahan profil skill akan menghasilkan nilai yang berbeda.

## 13. Dokumentasi antarmuka

| Halaman/bagian | Elemen dan fungsi |
| --- | --- |
| Lowongan | Profil skill, sumber data, pencarian, kategori, sorting, badge match, missing skills, dan Simpan ke wishlist |
| Lamaran saya | Ringkasan setiap lamaran, filter status/teks/ghosting, sorting, dan Buka detail |
| Catat lamaran | Input perusahaan, posisi, mode kerja, kebutuhan skill, status awal, CV, dan tanggal |
| Detail - Persiapan | Kontrol transisi, simulasi ghosting, checklist, progress, dan hapus lamaran |
| Detail - Riwayat | Log pembuatan/perubahan status dan catatan pengguna |
| Detail - Latihan interview | Pertanyaan, waktu 02:00, serta kontrol latihan |
| Statistik dan offer | Lima statistik, empty state, pilihan Offer A/B, rincian skor, dan rekomendasi |

Tampilan menggunakan CSS responsif. Loading, error, dan hasil kosong disediakan sebagai kondisi antarmuka yang berbeda. Dua kartu lowongan ditampilkan dahulu; tombol Lihat semua membuka hasil lain dalam dataset.

## 14. Panduan presentasi dan pembuktian kode

| Urutan penjelasan | Bukti source |
| --- | --- |
| Tujuan aplikasi dan menu | App.tsx serta komponen halaman |
| Props dan state | Data apps/skills serta callback dari App ke Explore/Tracker |
| Custom hooks | useLocalStorage.ts dan useDebounce.ts |
| Fetch dan cleanup | Explore.tsx dan jobService.ts |
| Form dan auto-focus | Manual.tsx: noValidate, validasi, form ref, focus() |
| Immutable update | Detail.tsx: spread, map, dan filter pada checklist |
| Aturan dan nilai turunan | model.ts, rules.ts, dan Stats.tsx |
| Cleanup timer dan Undo | Timer.tsx serta ref timeout pada App.tsx |

Setiap anggota perlu menjelaskan bagian yang dikerjakan dan siap memodifikasi contoh kecil, seperti durasi countdown, delay debounce, atau batas ghosting. Pembagian anggota mengikuti pengerjaan kelompok yang sebenarnya.

## 15. Command pemeriksaan

Jalankan dari root project. Pengujian helper memakai Node.js 24.

```powershell
npx tsc --noEmit
npm run typecheck
npm run build
npm run lint
npm run test:logic
```

`tsconfig.json` utama adalah konfigurasi project references dengan files kosong. Oleh karena itu, typecheck memeriksa tsconfig.app.json dan tsconfig.node.json secara eksplisit, sementara build menjalankan tsc -b sebelum bundling. Pemeriksaan helper memuat source rules dan model untuk menguji kasus normal serta batas nilai.

## 16. Hasil pengujian dan analisis

| Pemeriksaan otomatis | Hasil |
| --- | --- |
| Instalasi bersih npm ci | Berhasil |
| npx tsc --noEmit | Exit 0; konfigurasi root berupa project references |
| npm run typecheck | Exit 0; tipe aplikasi dan konfigurasi Vite diperiksa |
| npm run build | Exit 0; berkas produksi berhasil dibuat |
| npm run lint | Exit 0; dua warning set-state-in-effect pada Explore dan Timer |
| npm run test:logic | 17 pemeriksaan lulus |

Bukti perintah terdapat pada [checks.txt](docs/test-results/checks.txt) dan [checks.json](docs/test-results/checks.json). Tujuh belas kasus mencakup skor 75%/100%, kapital dan spasi, kebutuhan skill kosong, normalisasi identitas, batas tepat/melewati 14 hari, selisih interview 30/59/60 menit, pengecualian status OFFER dari konflik, serta status final dan GHOSTED.

Hasil tersebut memverifikasi kompilasi dan aturan helper. Skenario antarmuka pada bagian 11 menjadi prosedur verifikasi interaksi; output build dan helper tidak membuktikan seluruh interaksi browser atau ketersediaan Remotive di semua jaringan. Dua warning lint menunjukkan peluang perapian efek dan tidak menghentikan build.

Validasi manual diperkuat dengan pemeriksaan tanggal pada handler dan pengaturan noValidate sehingga fokus kesalahan ditangani melalui ref. Handler transisi juga memeriksa tanggal/jadwal dan memastikan nominal offer merupakan angka finite positif. Pemisahan komponen, hook, service, dan helper membuat setiap tanggung jawab mudah ditelusuri saat evaluasi.

## 17. Penanganan kendala

| Kendala | Penanganan |
| --- | --- |
| Node/npm tidak dikenali | Pasang Node.js, lalu buka ulang terminal |
| npm.ps1 diblokir | Pakai npm.cmd pada PowerShell atau terminal Command Prompt |
| package.json tidak ditemukan | Masuk ke folder hasil ekstraksi yang benar |
| Vite tidak dikenali | Jalankan npm ci terlebih dahulu |
| API gagal diakses | Gunakan Coba lagi atau Pakai data lokal |
| Hanya dua kartu terlihat | Klik Lihat semua lowongan |
| Lamaran berbeda saat pindah port | Gunakan origin browser yang sama untuk localStorage |
| Comparator kosong | Siapkan minimal dua lamaran OFFER dengan gaji positif |
| Status tidak dapat diubah | Periksa aturan transisi; OFFER dan REJECTED final |

## 18. Kesimpulan

Aku Mw Magang mengimplementasikan tujuh kelompok fitur pengelolaan lamaran melalui React dan TypeScript. Hooks menghubungkan input, penyimpanan, request, serta timer; immutable update menjaga konsistensi data bertingkat; derived state menyediakan match, ghosting, bentrok, statistik, dan skor offer dari data terkini.

Pemeriksaan tipe dan build berhasil, sedangkan 17 pemeriksaan helper mengonfirmasi aturan utama beserta batas waktunya. Struktur source dan panduan demo mendukung penjelasan alur program, verifikasi skenario modul, serta sesi tanya jawab dan mini live coding.
