# Aku Mw Magang — Praktikum Modul 5

Aplikasi frontend React untuk mencari lowongan magang, mencatat proses lamaran, menyiapkan interview, dan membandingkan offer. Panduan ini mengikuti `Soal Praktikum Modul 5.pdf` serta nama menu dan tombol pada `pweb-react-p01-2026.zip` yang diperiksa.

## 1. Hasil pengecekan terhadap modul

**Secara umum, tujuh fitur wajib sudah tersedia pada source.** React 19, TypeScript dengan `strict: true` pada konfigurasi aplikasi, Vite, dua custom hooks wajib, dan dataset fallback 15 lowongan juga tersedia. Dependency project tidak memakai library state management atau form yang dilarang. Pada source `src/` tidak ditemukan penggunaan tipe `any` atau `.push()`.

| Bagian modul | Implementasi dalam project |
| --- | --- |
| 1. Profil skill dan eksplorasi | Tambah/hapus skill, penolakan duplikat, match score dan missing skills, debounce 400 ms, filter kategori, sorting, fetch dengan AbortController, loading/error/empty state, dan wishlist |
| 2. Form manual | Input terkontrol, status awal WISHLIST/APPLIED, field CV dan tanggal kondisional, penolakan duplikat, serta fokus melalui ref untuk error validasi custom |
| 3. War Room | Menu **Lamaran saya**, filter gabungan, tiga sorting, badge ghosting, simulasi 15 hari di detail, serta banner bentrok dari seluruh data |
| 4. Detail lamaran | Pilihan transisi status, field kondisional, checklist immutable, progress, riwayat pembuatan/perubahan status, dan catatan manual |
| 5. Interview timer | Lima pertanyaan, countdown 02:00, Mulai/Jeda, Reset, Soal berikutnya, dan cleanup interval saat unmount |
| 6. Undo dan persistensi | Toast **Urungkan** selama 5 detik, timeout di `useRef`, serta aplikasi dan skill memakai `useLocalStorage<T>` |
| 7. Statistik dan comparator | Lima statistik sebagai derived state, pemilihan dua offer, perhitungan bobot 50/25/25, rekomendasi, serta empty state |

### Catatan implementasi

1. **Validasi form manual menggunakan handler submit dan `useRef`.** Form memakai `noValidate` agar input kosong masuk ke validasi custom. Field perusahaan, posisi, skill, versi CV, dan tanggal melamar diperiksa berurutan; kursor diarahkan ke field pertama yang gagal.
2. **Gunakan pengecekan TypeScript per project juga.** `tsconfig.json` utama memiliki `files: []` dan project references. Perintah `npx tsc --noEmit` saja tidak memeriksa seluruh file aplikasi. `npm run build` menjalankan `tsc -b`; `npm run typecheck` memeriksa source aplikasi dan konfigurasi Vite secara langsung.
3. **PDF menyebut Diagram State Machine, tetapi diagram panah terpisah tidak ditemukan dalam file yang dilampirkan.** Tabel transisi pada bagian 6 adalah perilaku source saat ini. Aturan eksplisit pada PDF sudah tercakup; cocokkan kembali jika asisten memberikan diagram atau revisi tambahan.
4. Status repository GitHub public, pembagian tugas, dan pengumpulan Google Form perlu dipenuhi oleh kelompok. Hal tersebut tidak dapat dipastikan hanya dari ZIP.

### Verifikasi yang sudah dijalankan

| Pemeriksaan | Hasil |
| --- | --- |
| `npm ci --no-audit --no-fund` | Berhasil |
| `npx tsc --noEmit` | Lolos; lihat catatan project references di atas |
| `npx tsc -p tsconfig.app.json --noEmit` | Lolos; source aplikasi benar-benar diperiksa |
| `npm run typecheck` | Lolos; aplikasi dan konfigurasi Vite diperiksa eksplisit |
| `npm run build` | Lolos; menghasilkan folder `dist/` |
| `npm run lint` | Selesai tanpa error, dengan dua warning `react(set-state-in-effect)` pada Explore dan Timer |
| `npm run test:logic` - 17 pemeriksaan logika helper | Lolos: skill match, normalisasi, batas ghosting 14 hari, batas bentrok 60 menit, dan aturan status utama |

Pemeriksaan dijalankan dengan Node.js `24.22.3` dan npm `11.19.1`. Uji klik seluruh alur browser dan keberhasilan koneksi Remotive secara langsung belum terverifikasi pada sesi pemeriksaan ini. Bagian 5 menyediakan langkah uji manual dan hasil yang diharapkan, bukan klaim bahwa seluruh testcase browser sudah dijalankan.

## 2. Persiapan dari awal di Windows

1. Siapkan **Node.js beserta npm**, **VS Code**, serta Chrome/Edge. Untuk mengikuti lingkungan yang diperiksa, gunakan Node.js 24.x. Engine Vite pada lockfile menerima Node `^20.19.0` atau `>=22.12.0`.
2. Ekstrak seluruh isi `pweb-react-p01-2026.zip` menggunakan **Extract All**.
3. Buka VS Code → **File → Open Folder** → pilih folder `pweb-react-p01-2026` yang langsung berisi `package.json` dan `package-lock.json`.
4. Buka **Terminal → New Terminal**.
5. Periksa Node dan npm:

```powershell
node -v
npm -v
```

Jika menjalankan dari PowerShell di luar VS Code, masuk ke folder project terlebih dahulu. Contoh berikut memakai lokasi ekstraksi di Downloads; sesuaikan dengan lokasimu:

```powershell
cd "$env:USERPROFILE\Downloads\pweb-react-p01-2026"
```

Jika hasil ekstraksi membuat dua folder bertingkat dengan nama sama, masuk lagi sampai `package.json` terlihat. Periksa dengan:

```powershell
Get-ChildItem
```

Project ini frontend mandiri. Seluruh data lamaran dan skill disimpan melalui localStorage browser.

## 3. Install, run, dan build

### Instalasi pertama

Jalankan dari folder yang berisi `package.json`:

```powershell
npm ci
npm run dev
```

`npm ci` memasang dependency sesuai lockfile. Tunggu sampai terminal menampilkan alamat lokal, biasanya:

```text
http://localhost:5173/
```

Buka alamat yang benar-benar tercetak pada terminal dan biarkan terminal tetap berjalan. Vite dapat memilih port berikutnya jika 5173 sedang digunakan.

Untuk menjalankan lagi setelah dependency terpasang:

```powershell
npm run dev
```

Untuk menghentikan server, tekan **Ctrl+C** pada terminal.

### Pemeriksaan sesuai modul

Buka terminal kedua pada folder project, lalu jalankan:

```powershell
npx tsc --noEmit
npm run typecheck
npm run build
```

Output build tersimpan di `dist/`. Pemeriksaan lint tambahan:

```powershell
npm run lint
npm run test:logic
```

Untuk melihat hasil produksi setelah build selesai:

```powershell
npm run preview
```

Buka alamat preview yang ditampilkan terminal, biasanya `http://localhost:4173/`.

**Untuk demo praktikum, jalankan source melalui `npm run dev`.** Gunakan struktur source, hooks, request fetch, dan hasil build sebagai bahan pembuktian saat demo.

## 4. Peta menu dan data awal

| Istilah di modul | Nama pada aplikasi |
| --- | --- |
| Eksplorasi Lowongan | **Lowongan** |
| Profil Skill Kapten | Panel **Skill saya** |
| War Room / Pipeline | **Lamaran saya** |
| Tambah manual | **+ Catat lamaran** |
| Detail lamaran | **Buka detail** |
| Checklist | Tab **Persiapan** |
| Activity Log | Tab **Riwayat** |
| Interview Prep | Tab **Latihan interview** |
| Undo | Tombol **Urungkan** di toast |
| Offer Comparator | **Statistik & offer** |

Saat penyimpanan browser masih kosong, skill awal adalah **React, TypeScript, CSS** dan daftar lamaran kosong. Sumber lowongan default **Data contoh lokal**, berisi 15 lowongan. Dua hasil pertama ditampilkan terlebih dahulu; klik **Lihat semua 15 lowongan** untuk membuka sisanya.

Untuk menguji API, ubah **Sumber lowongan** menjadi **Remotive API**. Data langsung diambil dari endpoint yang ditentukan modul. Jika gagal, tersedia **Coba lagi** dan **Pakai data lokal**.

Data localStorage memakai key:

- `amu.applications.v1`: seluruh objek lamaran, checklist, dan activity log.
- `amu.skills.v1`: daftar skill.

Gunakan alamat, port, dan browser yang sama saat menguji persistensi. `localhost`, `127.0.0.1`, server development, dan server preview memiliki penyimpanan origin yang berbeda.

## 5. Urutan demo — 10 testcase sesuai modul

Untuk memulai uji dari kondisi bersih, gunakan profil browser khusus pengujian. Jika mengulang pada profil yang sama, hapus hanya dua key aplikasi di **F12 → Application → Local Storage** setelah memastikan data latihan boleh dihapus, lalu refresh.

Pertahankan skill **React, TypeScript, CSS, Docker** setelah testcase 2 agar contoh skor pada testcase 10 sama dengan tabel di bawah.

### 1. Fetch dan Offline Error

1. Buka **Lowongan**, pilih **Remotive API**, lalu klik **Muat ulang**. Perhatikan loading dan daftar hasil ketika API tersedia.
2. Buka **F12 → Network**, ubah koneksi menjadi **Offline**, kemudian klik **Muat ulang**. Jika cache masih menyajikan hasil, aktifkan **Disable cache** selama DevTools terbuka dan ulangi.
3. Tunjukkan pesan **Lowongan belum bisa dimuat** beserta tombol **Coba lagi** dan **Pakai data lokal**.
4. Kembalikan koneksi ke **No throttling**, klik **Pakai data lokal**, lalu pastikan 15 lowongan tersedia.
5. Cari teks yang tidak ada untuk menunjukkan empty state, lalu kosongkan pencarian.

Hasil yang diharapkan: tersedia loading, error, retry, fallback lokal, dan empty state. Kembalikan koneksi online sebelum melanjutkan.

### 2. Skill Match Live

1. Pada data lokal, cari kartu **Frontend Intern — Nusantara Cloud**. Skill yang diminta: React, TypeScript, CSS, Docker.
2. Dengan tiga skill awal, match score adalah **75%** dan Docker masuk daftar belum dikuasai.
3. Pada **Tambah skill**, isi `Docker`, lalu klik **Tambah**.
4. Match berubah menjadi **100%**. Coba tambahkan `docker` untuk menunjukkan penolakan duplikat.

Hasil yang diharapkan: skor langsung dihitung ulang dari skill saat ini; perbedaan kapital tidak membuat skill baru.

### 3. Debounce Search

1. Ketik cepat `Frontend` pada **Cari posisi atau perusahaan**.
2. Berhenti mengetik dan perhatikan daftar hasil berubah setelah jeda sekitar **400 ms**.
3. Tunjukkan juga filter **Kategori** dan sorting **Skill paling cocok**.
4. Kosongkan pencarian dan kembalikan kategori ke **Semua kategori**.

Bukti kode: `useDebounce(word, 400)` pada `src/components/Explore.tsx`.

### 4. Anti-Duplikat dan Focus

1. Simpan **Frontend Intern — Nusantara Cloud** melalui **Simpan ke wishlist**.
2. Tunjukkan tombol berubah menjadi **Sudah Dilamar / tersimpan** dan disabled.
3. Buka **Lamaran saya → + Catat lamaran**. Isi Perusahaan `nusantara cloud`, Posisi `frontend intern`, dan Skill `React`.
4. Klik **Simpan**. Tunjukkan pesan duplikat serta fokus kembali ke input **Perusahaan**. Coba juga form kosong dan APPLIED tanpa tanggal untuk menunjukkan fokus ke field pertama yang salah.
5. Klik **Batal** agar tidak melanjutkan form duplikat.

Hasil yang diharapkan: pasangan company + role ditolak walaupun kapital berbeda. Validasi custom juga mencakup input kosong dan tanggal melamar.

### 5. State Machine

1. Buka detail **Frontend Intern — Nusantara Cloud**.
2. Pada status Wishlist, tunjukkan bahwa tujuan yang tersedia hanya **Sudah melamar**; Offer tidak tersedia.
3. Pilih **Sudah melamar**, isi Versi CV `CV-Frontend-v1.pdf` dan tanggal melamar, lalu klik **Simpan status**.
4. Pindahkan ke **Seleksi CV**, kemudian **Interview**.
5. Isi jadwal interview pada suatu tanggal yang dipilih, misalnya **1 Desember 2026 pukul 10:00**.
6. Buka **Riwayat** untuk menunjukkan log pembuatan dan perpindahan status.

Hasil yang diharapkan: urutan WISHLIST → APPLIED → SCREENING → INTERVIEW berjalan dan field kondisional wajib diisi.

### 6. Simulasi Ghosting

1. Buat lamaran kedua melalui **Lamaran saya → + Catat lamaran** dengan data berikut:

| Field | Isi |
| --- | --- |
| Perusahaan | Lintas Digital |
| Posisi | UI Engineer Intern |
| Mode kerja | Remote |
| Skill yang diminta | React, CSS, Figma |
| Status awal | Sudah mengirim lamaran |
| Versi CV | CV-UI-v1.pdf |
| Tanggal melamar | Isi tanggal yang dipilih |

2. Klik **Simpan**, lalu **Simulasi +15 hari** pada detail lamaran tersebut.
3. Tunjukkan badge **Rawan ghosting** dan kenaikan angka pada **Statistik & offer**.
4. Pada **Lamaran saya**, coba filter **Hanya rawan ghosting**, lalu matikan kembali.

Hasil yang diharapkan: status APPLIED/SCREENING dengan `lastUpdatedAt` lebih dari 14 hari memunculkan badge sebagai hasil perhitungan langsung.

### 7. Bentrok Interview

1. Buka detail lamaran **Lintas Digital** dari testcase 6.
2. Ubah ke **Seleksi CV**, kemudian **Interview** dengan tanggal yang sama seperti Nusantara Cloud dan jam **10:30**.
3. Tunjukkan banner **Interview bentrok**.
4. Buka **Lamaran saya**, ubah filter Status ke **Wishlist**. Banner harus tetap tampil meskipun dua interview tidak sedang ditampilkan daftar.
5. Kembalikan filter ke **Semua status**.

Hasil yang diharapkan: selisih 30 menit terdeteksi; tepat 60 menit tidak dianggap bentrok. Pengecekan memakai seluruh data `apps`, sebelum filter daftar.

### 8. Checklist dan Refresh

1. Buka detail **Lintas Digital → Persiapan**.
2. Tambah `Rapikan portofolio` dan `Latihan React Hooks`.
3. Centang satu tugas; tunjukkan **1/2 selesai** dan progress bar.
4. Buka **Riwayat**, tambahkan catatan `Siapkan jawaban STAR`.
5. Tekan **F5**, lalu buka kembali detail lamaran.
6. Pastikan checklist, centang, catatan, dan skill tetap tersimpan. Coba hapus satu checklist untuk menunjukkan aksi hapus, kemudian tambahkan kembali bila diperlukan.

Hasil yang diharapkan: data tetap utuh sesudah refresh dan setiap aksi checklist hanya mengubah lamaran terkait.

### 9. Timer Cleanup

1. Pada detail lamaran, buka **Latihan interview**. Waktu awal **02:00**.
2. Klik **Mulai**, kemudian **Jeda**, **Reset**, dan **Soal berikutnya**. Soal berikutnya mengembalikan waktu ke **02:00**.
3. Klik **Mulai**, lalu keluar dari detail melalui **← Lamaran saya** sebelum waktu habis.
4. Buka kembali detail dan tab latihan; jalankan timer lagi.
5. Perhatikan detik berjalan normal serta Console tidak menampilkan error timer.

Hasil yang diharapkan: interval lama dibersihkan saat komponen Timer unmount. Source menampilkan lima pertanyaan latihan.

### 10. Undo dan Offer Comparator

1. Hapus lamaran **Lintas Digital**, lalu klik **Urungkan** sebelum 5 detik.
2. Buka kembali detail; pastikan checklist dan riwayat ikut pulih.
3. Untuk uji timer Undo berturut-turut: hapus satu lamaran, tunggu sekitar 2 detik, hapus lamaran lain, lalu klik **Urungkan** sekitar 3 detik setelah penghapusan kedua. Toast kedua seharusnya masih tersedia. Yang dipulihkan adalah lamaran terakhir yang dihapus. Jalankan percobaan ini setelah demo utama atau siapkan ulang lamaran yang terhapus untuk langkah berikutnya.
4. Pindahkan kedua lamaran yang sudah INTERVIEW ke **Dapat offer** dan isi:

| Offer | Gaji per bulan | Mode kerja | Skill match dengan React, TypeScript, CSS, Docker |
| --- | ---: | --- | ---: |
| Nusantara Cloud — Frontend Intern | 4500000 | Hybrid | 100% |
| Lintas Digital — UI Engineer Intern | 6000000 | Remote | 67% |

5. Buka **Statistik & offer**, pilih kedua tawaran, lalu tunjukkan skor dan badge rekomendasi.

Rumus implementasi:

```text
Normalisasi gaji = (gaji offer / gaji tertinggi dari dua offer) × 100
Total = (normalisasi gaji × 0,50) + (skor mode × 0,25) + (skill match × 0,25)
Skor mode: Remote 100, Hybrid 75, Onsite 50
```

| Offer | Kontribusi gaji | Kontribusi mode | Kontribusi skill | Total tampilan |
| --- | ---: | ---: | ---: | ---: |
| Nusantara Cloud | 37,50 | 18,75 | 25,00 | 81,3 / 100 |
| Lintas Digital | 50,00 | 25,00 | 16,75 | 91,8 / 100 |

Hasil yang diharapkan: **Lintas Digital** mendapat **Rekomendasi terbaik**. OFFER dan REJECTED merupakan status final. Jika jumlah offer kurang dari dua, muncul pesan kebutuhan dua tawaran; jika skor sama, source menampilkan **Skor setara**.

## 6. Status dan rumus yang perlu dijelaskan saat demo

### Pemetaan state machine pada source

| Status | Label aplikasi | Tujuan yang tersedia |
| --- | --- | --- |
| WISHLIST | Wishlist | APPLIED |
| APPLIED | Sudah melamar | SCREENING, REJECTED, GHOSTED |
| SCREENING | Seleksi CV | INTERVIEW, REJECTED, GHOSTED |
| INTERVIEW | Interview | OFFER, REJECTED, GHOSTED |
| GHOSTED | Tidak ada kabar | SCREENING |
| OFFER | Dapat offer | Final |
| REJECTED | Ditolak | Final |

Aturan transisi berada pada `src/types/model.ts`; validasi pilihan status digunakan oleh `src/components/Detail.tsx`.

### Statistik dan derived state

| Nilai | Cara dihitung pada source |
| --- | --- |
| Total lamaran | Jumlah seluruh lamaran, termasuk Wishlist |
| Response rate | Jumlah status SCREENING/INTERVIEW/OFFER/REJECTED ÷ jumlah lamaran selain WISHLIST × 100 |
| Interview rate | Lamaran selain WISHLIST yang punya `interviewDateTime` ÷ jumlah lamaran selain WISHLIST × 100 |
| Rawan ghosting | APPLIED/SCREENING yang melewati 14 hari sejak `lastUpdatedAt` |
| Total offer | Jumlah lamaran berstatus OFFER |
| Skill match | `Math.round(jumlahCocok / totalRequired * 100)`; source memberi 0 jika required skills kosong |

PDF tidak merinci formula response rate dan interview rate; tabel ini menjelaskan pilihan implementasi yang ada. Statistik, kecocokan skill, ghosting, konflik jadwal, dan skor offer dihitung dari state saat render, bukan disimpan sebagai state hasil terpisah.

## 7. File yang dibuka untuk pembuktian React dan hooks

| Yang dijelaskan | File |
| --- | --- |
| React root dan StrictMode | `src/main.tsx` |
| State aplikasi, props antar komponen, Undo, dan banner konflik global | `src/App.tsx` |
| Custom Hook penyimpanan generik | `src/hooks/useLocalStorage.ts` |
| Custom Hook debounce generik dan cleanup timeout | `src/hooks/useDebounce.ts` |
| Fetch API/fallback dan penerusan AbortSignal | `src/services/jobService.ts` |
| useEffect, AbortController, loading/error/empty, serta match badge | `src/components/Explore.tsx` |
| Controlled form, validasi, dan fokus melalui ref form | `src/components/Manual.tsx` |
| Pencarian, filter, sorting pipeline | `src/components/Tracker.tsx` |
| Status, checklist dengan spread/map/filter, serta activity log | `src/components/Detail.tsx` |
| useEffect dengan clearInterval saat cleanup | `src/components/Timer.tsx` |
| Statistik dan comparator sebagai derived state | `src/components/Stats.tsx` |
| Interface Application, tipe status, dan tabel transisi | `src/types/model.ts` |
| Helper skill match, ghosting, bentrok, dan format data | `src/utils/rules.ts` |
| Dataset fallback 15 lowongan | `public/magang-fallback.json` |

**Props** membawa data dan callback dari parent ke child, misalnya `apps`, `skills`, dan `onSave` pada Explore. **State** menyimpan nilai yang berubah, seperti lamaran, skill, input form, filter, dan detik timer. Custom hooks membungkus logika yang dipakai ulang; update checklist membuat objek/array baru agar state tetap immutable.

## 8. Troubleshooting singkat

| Kendala | Langkah |
| --- | --- |
| `node` / `npm` tidak dikenali | Pastikan Node.js terpasang, lalu buka ulang VS Code/terminal |
| `npm.ps1 cannot be loaded` | Gunakan terminal Command Prompt di VS Code, atau pakai `npm.cmd ci` dan `npm.cmd run dev` di PowerShell |
| `ENOENT package.json` | Pindah ke folder yang langsung berisi `package.json` |
| Dependency belum tersedia / Vite tidak dikenali | Jalankan `npm ci` dari folder project |
| Remotive gagal dimuat | Klik **Coba lagi** atau **Pakai data lokal** |
| Hanya dua kartu tampil | Klik **Lihat semua … lowongan** |
| Data terlihat berbeda setelah pindah alamat | Gunakan browser, hostname, dan port yang sama karena localStorage mengikuti origin |
| Comparator belum tampil | Pastikan dua lamaran mencapai status OFFER dengan nominal gaji positif |
| Tombol perubahan status hilang | Periksa status: OFFER/REJECTED bersifat final |

## 9. Ketentuan pengumpulan modul

Sesuai PDF, buat repository GitHub **public** dengan nama **pweb-react-p01-2026** dan kumpulkan link melalui [form pengumpulan modul](https://its.id/m/SubmitPemweb2026). Sertakan source dan lockfile; `.gitignore` yang tersedia mengecualikan `node_modules/` serta `dist/`.

Panduan ini tersedia sebagai `PANDUAN_RUN_DEMO.md`; `README.md` menjadi halaman awal repository dan `LAPORAN.md` memuat laporan praktikum. Seluruh anggota perlu memahami bagian yang dikerjakan, alur state/hooks, dan bersiap untuk tanya jawab serta mini live coding. Revisi requirement dari asisten tetap menjadi acuan terakhir.
