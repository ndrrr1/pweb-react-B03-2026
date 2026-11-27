# Aku Mw Magang — Praktikum Modul 5

**Pemrograman Website 2026 · Kelompok B03**

Frontend React untuk mengelola pencarian magang dari eksplorasi lowongan, pengiriman lamaran, persiapan interview, sampai perbandingan offer. README ini menjelaskan cara menjalankan, cara kerja kode, pembuktian **7 fitur soal**, urutan **10 testcase**, dan **23 screenshot aplikasi yang dijalankan dari build source terbaru**.

| Informasi | Keterangan |
| --- | --- |
| Repository sesuai soal | `pweb-react-p01-2026` — public |
| Stack | React 19 + TypeScript strict + Vite + CSS |
| Data lowongan | Remotive API dan 15 lowongan fallback lokal |
| Penyimpanan | localStorage browser untuk lamaran, checklist, riwayat, dan skill |
| Dokumentasi tambahan | [Panduan run dan demo](PANDUAN_RUN_DEMO.md), [laporan](LAPORAN.md), [cara upload GitHub](UPLOAD_GITHUB.md) |
| Bukti pemeriksaan | [Log command](docs/test-results/checks.txt), [hasil terstruktur](docs/test-results/checks.json), [catatan uji antarmuka](docs/test-results/ui-checks.md) |

## Daftar isi

1. [Cara menjalankan dari awal](#1-cara-menjalankan-dari-awal)
2. [Stack, struktur, dan urutan pengerjaan modul](#2-stack-struktur-dan-urutan-pengerjaan-modul)
3. [Model data, props, dan state](#3-model-data-props-dan-state)
4. [Pembuktian soal 1 — Profil skill dan eksplorasi](#4-pembuktian-soal-1--profil-skill-dan-eksplorasi)
5. [Pembuktian soal 2 — Form manual](#5-pembuktian-soal-2--form-manual)
6. [Pembuktian soal 3 — War Room, ghosting, dan bentrok](#6-pembuktian-soal-3--war-room-ghosting-dan-bentrok)
7. [Pembuktian soal 4 — Detail, checklist, dan activity log](#7-pembuktian-soal-4--detail-checklist-dan-activity-log)
8. [Pembuktian soal 5 — Interview timer](#8-pembuktian-soal-5--interview-timer)
9. [Pembuktian soal 6 — Undo dan localStorage](#9-pembuktian-soal-6--undo-dan-localstorage)
10. [Pembuktian soal 7 — Statistik dan comparator](#10-pembuktian-soal-7--statistik-dan-comparator)
11. [Urutan 10 testcase sesuai modul](#11-urutan-10-testcase-sesuai-modul)
12. [Pembuktian React, hooks, dan hasil pemeriksaan](#12-pembuktian-react-hooks-dan-hasil-pemeriksaan)
13. [Upload GitHub dan penanganan kendala](#13-upload-github-dan-penanganan-kendala)

## 1. Cara menjalankan dari awal

### 1.1 Persiapan Windows

1. Siapkan **Node.js 24**, npm, VS Code, dan Chrome/Edge. Lingkungan pemeriksaan memakai Node.js `24.22.3` dan npm `11.19.1`.
2. Ekstrak seluruh ZIP project.
3. Pada VS Code, pilih **File → Open Folder**. Buka folder yang langsung berisi `package.json` dan `package-lock.json`.
4. Pilih **Terminal → New Terminal** dan periksa runtime:

```powershell
node -v
npm -v
```

Jika terminal dibuka dari luar folder project, masuk dahulu ke lokasi ekstraksi. Contoh:

```powershell
cd "$env:USERPROFILE\Downloads\pweb-react-p01-2026"
Get-ChildItem
```

Pastikan `package.json` terlihat. Hasil ekstraksi tertentu membuat folder dengan nama sama bertingkat; pilih folder paling dalam yang berisi file tersebut.

### 1.2 Instalasi dan development server

```powershell
npm ci
npm run dev
```

`npm ci` memasang dependency mengikuti lockfile. Buka alamat yang dicetak terminal, biasanya **http://localhost:5173/**. Biarkan terminal berjalan selama aplikasi dipakai. Vite dapat memilih port lain apabila port awal digunakan.

Saat menjalankan kembali, cukup gunakan:

```powershell
npm run dev
```

Tekan **Ctrl+C** untuk menghentikan server. Project menyediakan satu frontend mandiri dengan data browser; proses demo menggunakan server Vite tersebut.

### 1.3 Pemeriksaan dan hasil produksi

Buka terminal kedua pada folder project:

```powershell
npx tsc --noEmit
npm run typecheck
npm run build
npm run lint
npm run test:logic
```

`npm run typecheck` memeriksa `tsconfig.app.json` dan `tsconfig.node.json` secara eksplisit. Konfigurasi root menggunakan project references dan `files: []`, sehingga `npx tsc --noEmit` saja belum mewakili pemeriksaan seluruh source.

Build menghasilkan folder `dist/`. Untuk membuka versi produksi:

```powershell
npm run preview
```

Gunakan alamat preview yang dicetak terminal, biasanya **http://localhost:4173/**. Pengujian helper `npm run test:logic` menggunakan Node.js 24 dan tidak menambah dependency aplikasi.

## 2. Stack, struktur, dan urutan pengerjaan modul

### 2.1 Pembuktian ketentuan teknologi

| Ketentuan soal | Bukti dalam project |
| --- | --- |
| React 19 | `react` dan `react-dom` versi terpasang 19.3.1 pada [package-lock.json](package-lock.json) |
| TypeScript strict | `strict: true` pada [tsconfig.app.json](tsconfig.app.json) dan [tsconfig.node.json](tsconfig.node.json) |
| Vite dan React TypeScript | [vite.config.ts](vite.config.ts), [index.html](index.html), dan [main.tsx](src/main.tsx#L6) |
| Tipe jelas tanpa `any` | Interface/union pada [model.ts](src/types/model.ts#L1); source `src/` diperiksa dan tidak memuat tipe `any` |
| Hooks bawaan/custom | Dependency runtime pada [package.json](package.json) hanya React dan React DOM; state, form, dan fetch ditulis sendiri |
| Dataset fallback | [public/magang-fallback.json](public/magang-fallback.json) berisi 15 lowongan |
| Arsitektur modular | Folder `components/`, `hooks/`, `services/`, `types/`, dan `utils/` tersedia |

Versi terpasang lain: Vite 8.3.8, TypeScript 7.0.2, plugin React untuk Vite 6.3.0, dan Oxlint 1.94.0. Angka mengikuti lockfile project.

### 2.2 Fungsi folder dan file

| Lokasi | Penjelasan |
| --- | --- |
| [src/main.tsx](src/main.tsx) | Membuat React root dan memasang App di dalam StrictMode |
| [src/App.tsx](src/App.tsx) | Navigasi, state utama, penyimpanan lamaran/skill, add/delete/Undo, dan banner konflik global |
| [src/components/Explore.tsx](src/components/Explore.tsx) | Profil skill, fetch lowongan, filter, pencarian, match badge, dan wishlist |
| [src/components/Manual.tsx](src/components/Manual.tsx) | Controlled form, validasi berurutan, dan fokus ke input error |
| [src/components/Tracker.tsx](src/components/Tracker.tsx) | Pipeline/War Room, filter gabungan, dan sorting |
| [src/components/Detail.tsx](src/components/Detail.tsx) | Transisi status, persiapan, riwayat, simulasi ghosting, dan panel timer |
| [src/components/Timer.tsx](src/components/Timer.tsx) | Lima pertanyaan, countdown, kontrol timer, dan cleanup |
| [src/components/Stats.tsx](src/components/Stats.tsx) | Lima statistik dan perbandingan dua offer |
| [src/hooks/](src/hooks/) | Custom hook generik useLocalStorage dan useDebounce |
| [src/services/jobService.ts](src/services/jobService.ts) | Fetch API/fallback dan pemeriksaan bentuk response |
| [src/types/model.ts](src/types/model.ts) | Interface, union status, mode kerja, tabel transisi, dan pembentuk objek awal |
| [src/utils/rules.ts](src/utils/rules.ts) | Fungsi murni skill match, ghosting, konflik jadwal, dan formatter |
| [scripts/check-logic.mjs](scripts/check-logic.mjs) | Tujuh belas pemeriksaan terhadap helper dan aturan status |
| [docs/screenshots/](docs/screenshots/) | Dua puluh tiga gambar bukti antarmuka |

### 2.3 Pemetaan delapan langkah pengerjaan di PDF

| Langkah modul | Hasil yang dapat diperiksa |
| --- | --- |
| 1. Siapkan Vite + React + TypeScript | package.json, konfigurasi Vite/TypeScript, main.tsx, dan `npm run dev` |
| 2. Salin dataset | public/magang-fallback.json |
| 3. Buat struktur folder | Lima folder wajib di dalam src/ |
| 4. Tipe dan helper | Interface Application/Job, tabel transisi di model.ts, serta fungsi match/ghost/conflicts di rules.ts |
| 5. Dua custom hooks | useLocalStorage<T> dan useDebounce<T> |
| 6. Service fetch | jobService.ts |
| 7. Fitur 1–7 | Pembuktian pada bagian 4–10 README ini |
| 8. Build dan testcase | Bagian 11–12 serta log pemeriksaan |

Tabel transisi saat ini berada pada `src/types/model.ts`, sedangkan fungsi perhitungan murni berada pada `src/utils/rules.ts`. PDF menyebut diagram state machine; tabel pada bagian 7 menunjukkan tepatnya aturan yang diterapkan source.

## 3. Model data, props, dan state

### 3.1 Objek Application

Bukti: [interface Application](src/types/model.ts#L19).

```ts
export interface Application {
  id: string;
  company: string;
  role: string;
  workMode: Mode;
  status: Status;
  requiredSkills: string[];
  cvVersion: string;
  appliedDate: string;
  interviewDateTime: string;
  salaryOffer: number;
  lastUpdatedAt: string;
  checklist: { id: string; text: string; done: boolean }[];
  activityLogs: { id: string; timestamp: string; message: string }[];
}
```

| Field | Kegunaan |
| --- | --- |
| id | Identitas unik yang dipakai sebagai key dan target perubahan |
| company + role | Identitas lamaran dan dasar pencegahan duplikat |
| workMode, salaryOffer | Masukan Offer Comparator |
| status | Tahap seleksi yang mengikuti tabel transisi |
| requiredSkills | Kebutuhan skill untuk match score |
| cvVersion, appliedDate | Diisi ketika APPLIED |
| interviewDateTime | Diisi ketika INTERVIEW |
| lastUpdatedAt | Timestamp pembaruan status untuk menghitung ghosting |
| checklist | Persiapan yang dimiliki lamaran tersebut |
| activityLogs | Riwayat otomatis dan catatan pengguna |

Source memakai nilai awal string kosong dan `salaryOffer: 0` untuk field yang belum digunakan. Field menjadi wajib saat memasuki status terkait. Checklist dan activity log disimpan di dalam objek lamaran, sehingga setiap lamaran mempunyai data persiapan sendiri.

### 3.2 State utama dan alur props

Bukti: [App.tsx](src/App.tsx#L12).

```tsx
const [page, go] = useState<Screen>("Lowongan"),
  [apps, store] = useLocalStorage<Application[]>("amu.applications.v1", []),
  [skills, setSkills] = useLocalStorage<string[]>("amu.skills.v1", [
    "React",
    "TypeScript",
    "CSS",
  ]),
  [id, select] = useState(""),
  [removed, undo] = useState<Application | null>(null);
const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
```

| State | Makna |
| --- | --- |
| apps | Seluruh lamaran yang menjadi sumber data halaman |
| skills | Profil skill untuk menghitung kecocokan |
| page | Halaman/komponen yang sedang ditampilkan |
| id | ID lamaran yang dipilih untuk detail |
| removed | Objek terakhir yang dapat dikembalikan lewat Undo |

App meneruskan data dan callback ke child. Contohnya, Explore menerima `apps`, `skills`, `onSkills`, dan `onSave`. Saat tombol wishlist ditekan, Explore memanggil callback; App membentuk objek lamaran dan menyimpan array baru. Tracker serta Stats menerima perubahan yang sama melalui props.

**Props** adalah masukan/callback dari parent. **State** menyimpan nilai yang berubah dan memicu render. Nilai hasil perhitungan seperti skor, statistik, dan badge ghosting dihitung dari state tersebut.

## 4. Pembuktian soal 1 — Profil skill dan eksplorasi

### 4.1 Requirement dan lokasi kode

| Subbagian soal | Implementasi dan bukti kode |
| --- | --- |
| Minimal tiga skill awal | React, TypeScript, CSS pada [App.tsx](src/App.tsx#L15) |
| Tambah, hapus, tolak duplikat skill | Normalisasi dan pemeriksaan `skills.some` pada [Explore.tsx](src/components/Explore.tsx#L73) |
| Simpan skill | State skills memakai useLocalStorage pada App |
| useEffect + fetch + AbortController | [Explore.tsx](src/components/Explore.tsx#L31) dan [jobService.ts](src/services/jobService.ts#L13) |
| Loading, error, retry/fallback, empty | Cabang render pada [Explore.tsx](src/components/Explore.tsx#L160) |
| Pencarian tertunda 400 ms | [useDebounce(word, 400)](src/components/Explore.tsx#L30) |
| Filter kategori dan sorting match | [Filter/sort Explore](src/components/Explore.tsx#L46) |
| Score, warna badge, dan missing skills | [rules.ts](src/utils/rules.ts#L2) dan [badge Explore](src/components/Explore.tsx#L199) |
| Wishlist dan disabled saat tersimpan | [Explore.tsx](src/components/Explore.tsx#L187), [saveJob pada App](src/App.tsx#L48) |

### 4.2 Penjelasan fetch dan cleanup

```tsx
const query = useDebounce(word, 400);
useEffect(() => {
  const ctl = new AbortController();
  state("loading");
  loadJobs(live, ctl.signal)
    .then((j) => {
      if (!ctl.signal.aborted) {
        setJobs(j);
        state("ready");
      }
    })
    .catch(() => {
      if (!ctl.signal.aborted) state("error");
    });
  return () => ctl.abort();
}, [live, retry]);
```

Effect berjalan ketika sumber data atau penghitung retry berubah. AbortController membatalkan request lama saat effect dibersihkan. Pemeriksaan `signal.aborted` menjaga response lama agar tidak memperbarui state halaman yang sudah berganti sumber.

Service mengambil endpoint Remotive sesuai soal. Hasil JSON dibaca sebagai `unknown` lalu diperiksa sebelum dipakai. `tags` menjadi requiredSkills. Dataset lokal dapat dipilih lewat dropdown; fallback yang diimpor juga tersedia saat request lokal gagal.

### 4.3 Penjelasan debounce dan skill match

Bukti: [useDebounce.ts](src/hooks/useDebounce.ts#L2).

```ts
import { useEffect, useState } from "react";
export function useDebounce<T>(value: T, delay: number) {
  const [result, set] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => set(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return result;
}
```

Setiap perubahan keyword membuat timeout baru dan membersihkan timeout lama. Nilai pencarian efektif baru diganti setelah pengguna berhenti mengetik selama delay yang ditentukan.

Bukti: [fungsi match](src/utils/rules.ts#L2).

```ts
export function match(required: string[], skills: string[]) {
  const known = new Set(skills.map(norm));
  const hits = required.filter((s) => known.has(norm(s)));
  return {
    hits,
    missing: required.filter((s) => !known.has(norm(s))),
    score: required.length
      ? Math.round((hits.length / required.length) * 100)
      : 0,
  };
}
```

Skill dinormalisasi dengan trim dan lowercase, kemudian diperiksa terhadap Set skill pengguna. `hits` menyimpan kecocokan, `missing` menyimpan kebutuhan yang belum dipenuhi, dan `score` mengikuti pembulatan pada rumus soal. Kebutuhan skill kosong diberi skor 0 agar pembagian tidak menghasilkan NaN.

| Skor | Warna |
| --- | --- |
| ≥ 70% | Hijau |
| 40–69% | Kuning |
| < 40% | Merah |

### 4.4 Cara membuktikan dan screenshot

1. Pada data lokal, lihat **Frontend Intern — Nusantara Cloud** dengan tiga skill awal: skor 75%, Docker masih missing.
2. Tambahkan `Docker`: skor menjadi 100% dan kebutuhan tersebut terpenuhi.
3. Simpan lowongan: tombol berubah disabled menjadi **Sudah Dilamar / tersimpan**.
4. Cari `Frontend`, coba kategori/sorting, lalu cari teks yang tidak ada untuk memperlihatkan empty state.
5. Pilih **Remotive API** untuk memperlihatkan data hasil request.

**SS 01 — Skill awal: 3/4 cocok dan Docker masih missing.**

![Profil skill dan eksplorasi awal](docs/screenshots/01-eksplorasi-awal.jpg)

**SS 02 — Setelah Docker ditambahkan, match menjadi 100%.**

![Perubahan match setelah menambah Docker](docs/screenshots/02-skill-docker.jpg)

**SS 03 — Dua lowongan tersimpan; tombol wishlist disabled.**

![Wishlist tersimpan dan tombol disabled](docs/screenshots/03-wishlist-tersimpan.jpg)

**SS 21 — Pencarian Frontend menghasilkan satu lowongan.**

![Hasil pencarian melalui keyword debounce](docs/screenshots/21-search-debounce.jpg)

Screenshot menunjukkan hasil filter. Delay 400 ms dibuktikan pada pemanggilan hook dan cleanup timeout, serta dapat diamati saat mengetik cepat pada demo.

**SS 22 — Empty state untuk keyword yang tidak cocok.**

![State kosong pada hasil pencarian](docs/screenshots/22-empty-state.jpg)

**SS 23 — Remotive API berhasil memuat data pada sesi dokumentasi.**

![Lowongan hasil Remotive API](docs/screenshots/23-live-api.jpg)

Isi lowongan live dapat berubah. Screenshot ini menunjukkan hasil API yang tampil saat pengambilan gambar. Untuk pembuktian error/offline, jalankan langkah testcase 1 pada bagian 11; screenshot live tidak mewakili kondisi offline.

## 5. Pembuktian soal 2 — Form manual

### 5.1 Requirement dan lokasi kode

| Subbagian soal | Implementasi |
| --- | --- |
| Form terkontrol | Input memakai value dan onChange dari state `a` atau `tags` |
| Perusahaan, posisi, mode, skill, status awal | [Manual.tsx](src/components/Manual.tsx#L93) |
| Status awal WISHLIST/APPLIED | Pilihan pada select Status awal |
| Field CV dan tanggal saat APPLIED | Input kondisional pada [Manual.tsx](src/components/Manual.tsx#L144) |
| Tolak kosong, whitespace, dan duplikat | Validasi berurutan mulai [baris 46](src/components/Manual.tsx#L46) |
| Auto-focus melalui useRef | Ref form, noValidate, nama field, querySelector, dan focus pada [baris 71](src/components/Manual.tsx#L71) |

Contoh controlled input dari source:

```tsx
<input
  name="company"
  required
  value={a.company}
  onChange={(e) => change("company", e.target.value)}
/>
```

Setiap ketikan memperbarui state melalui `change`. Saat submit, skill dipisahkan dengan koma, di-trim, dan disaring dari entri kosong. Company dan role dibandingkan menggunakan normalisasi yang sama seperti saat menyimpan wishlist.

### 5.2 Auto-focus ke error pertama

Form memakai `noValidate` supaya pemeriksaan custom menangani input kosong. Handler memeriksa perusahaan, posisi, duplikat, skill, CV, dan tanggal secara berurutan, kemudian menentukan nama field pertama yang salah.

```tsx
if (key) {
  err(msg);
  form.current
    ?.querySelector<HTMLInputElement>('[name="' + key + '"]')
    ?.focus();
  return;
}
```

Ref menyimpan akses ke elemen form. `querySelector` mencari input berdasarkan `name`, lalu `focus()` memindahkan kursor. Tanggal APPLIED juga diperiksa pada handler dan inputnya memiliki `name="appliedDate"`.

### 5.3 Cara membuktikan dan screenshot

1. Simpan Nusantara Cloud/Frontend Intern dari eksplorasi.
2. Pada form manual, isi `nusantara cloud` dan `frontend intern`, lalu submit. Duplikat tetap ditolak meskipun kapital berbeda.
3. Ubah menjadi perusahaan/posisi baru dan pilih APPLIED. Isi CV tetapi kosongkan tanggal.
4. Submit: pesan tanggal muncul dan fokus berpindah ke input tanggal.

**SS 04 — Penolakan duplikat dan fokus pada perusahaan.**

![Validasi company dan role duplikat](docs/screenshots/04-validasi-duplikat.jpg)

**SS 05 — Field CV/tanggal muncul ketika APPLIED; tanggal kosong ditolak.**

![Form APPLIED dan auto-focus input tanggal](docs/screenshots/05-form-applied-dan-focus.jpg)

## 6. Pembuktian soal 3 — War Room, ghosting, dan bentrok

### 6.1 Requirement dan lokasi kode

| Subbagian soal | Implementasi |
| --- | --- |
| Daftar status, CV, checklist X/Y, dan match | [Tracker.tsx](src/components/Tracker.tsx#L91) |
| Pencarian + status + hanya ghosting | Rangkaian filter pada [Tracker.tsx](src/components/Tracker.tsx#L21) |
| Terbaru/interview terdekat/offer tertinggi | Pembanding sort pada [Tracker.tsx](src/components/Tracker.tsx#L29) |
| Rawan ghosting sebagai derived state | [ghost pada rules.ts](src/utils/rules.ts#L13) |
| Simulasi 15 hari | [Detail.tsx](src/components/Detail.tsx#L171) |
| Bentrok dihitung dari seluruh data | [conflicts pada rules.ts](src/utils/rules.ts#L19) dipanggil dari [App.tsx](src/App.tsx#L98) |

### 6.2 Penjelasan ghosting

```ts
export function ghost(a: Application) {
  return (
    ["APPLIED", "SCREENING"].includes(a.status) &&
    Date.now() - Date.parse(a.lastUpdatedAt) > 14 * 86400000
  );
}
```

Badge dihitung langsung dari status dan timestamp. Batasnya **lebih dari** 14 hari, sehingga tepat 14 hari belum masuk rawan ghosting. Simulasi memundurkan lastUpdatedAt sebesar 15 × 86.400.000 ms; status tetap APPLIED/SCREENING dan badge muncul dari perhitungan tersebut.

### 6.3 Penjelasan bentrok global

```ts
export function conflicts(all: Application[]) {
  const interviews = all.filter(
    (a) => a.status === "INTERVIEW" && a.interviewDateTime,
  );
  return interviews.flatMap((a, i) =>
    interviews
      .slice(i + 1)
      .filter(
        (b) =>
          Math.abs(
            Date.parse(a.interviewDateTime) - Date.parse(b.interviewDateTime),
          ) < 3600000,
      )
      .map((b) => [a, b] as const),
  );
}
```

Helper membandingkan pasangan interview dengan selisih absolut kurang dari 3.600.000 ms. `slice(i + 1)` menghindari pengecekan pasangan yang sama dua kali. Tepat 60 menit tidak dianggap bentrok.

App memanggil `conflicts(apps)` sebelum memilih halaman/hasil filter. Karena inputnya seluruh state lamaran, banner tetap tampil ketika Tracker sedang menampilkan status lain.

### 6.4 Cara membuktikan dan screenshot

1. Buat lamaran APPLIED lalu buka detail dan klik **Simulasi +15 hari**.
2. Tampilkan daftar lamaran dan coba toggle **Hanya rawan ghosting**.
3. Jadwalkan Nusantara Cloud dan Lintas Digital pada tanggal yang sama, pukul 10:00 dan 10:30.
4. Setelah banner bentrok muncul, ubah filter status menjadi Wishlist.

**SS 06 — Badge rawan ghosting sesudah simulasi.**

![Detail lamaran dengan simulasi ghosting](docs/screenshots/06-simulasi-ghosting.jpg)

**SS 07 — War Room menampilkan status, CV, progress, match, serta badge.**

![Pipeline lamaran dan filter](docs/screenshots/07-war-room.jpg)

**SS 08 — Toggle hanya rawan ghosting menyisakan lamaran terkait.**

![Filter hanya rawan ghosting](docs/screenshots/08-filter-ghosting.jpg)

**SS 15 — Dua interview berselisih 30 menit memunculkan banner.**

![Banner bentrok dua jadwal interview](docs/screenshots/15-bentrok-interview.jpg)

**SS 16 — Filter Wishlist menghasilkan 0 lamaran, tetapi banner tetap tampil.**

![Banner tetap muncul walaupun lamaran difilter](docs/screenshots/16-bentrok-saat-filter.jpg)

## 7. Pembuktian soal 4 — Detail, checklist, dan activity log

### 7.1 Requirement dan lokasi kode

| Subbagian soal | Implementasi |
| --- | --- |
| Tujuan status hanya yang diizinkan | Tabel transitions dan options berdasarkan status saat ini |
| Syarat APPLIED/INTERVIEW/OFFER | Guard submit pada [Detail.tsx](src/components/Detail.tsx#L62) dan input kondisional |
| Tambah/centang/hapus checklist | Spread, map, dan filter pada Detail |
| Progress X/Y dan progress bar | Banyak item done dibanding panjang checklist |
| Log otomatis | saveJob/form membuat log awal; transisi menambahkan log status |
| Catatan manual | [Detail.tsx](src/components/Detail.tsx#L283) menambahkan pesan ke activityLogs |

### 7.2 State machine

Bukti: [model.ts](src/types/model.ts#L43).

```ts
export const transitions: Record<Status, Status[]> = {
  WISHLIST: ["APPLIED"],
  APPLIED: ["SCREENING", "REJECTED", "GHOSTED"],
  SCREENING: ["INTERVIEW", "REJECTED", "GHOSTED"],
  INTERVIEW: ["OFFER", "REJECTED", "GHOSTED"],
  GHOSTED: ["SCREENING"],
  OFFER: [],
  REJECTED: [],
};
```

| Status saat ini | Tujuan |
| --- | --- |
| WISHLIST | APPLIED |
| APPLIED | SCREENING, REJECTED, GHOSTED |
| SCREENING | INTERVIEW, REJECTED, GHOSTED |
| INTERVIEW | OFFER, REJECTED, GHOSTED |
| GHOSTED | SCREENING |
| OFFER | Final |
| REJECTED | Final |

Handler memeriksa tujuan status, CV/tanggal, jadwal, serta gaji finite positif. Setiap perpindahan menyimpan status baru, lastUpdatedAt, field yang terkait, dan satu activity log baru. WISHLIST hanya menawarkan APPLIED, sehingga tidak dapat langsung menuju OFFER.

### 7.3 Immutable update pada nested checklist

Cuplikan saat mencentang item:

```tsx
<input
  type="checkbox"
  checked={t.done}
  onChange={() =>
    update({
      ...a,
      checklist: a.checklist.map((c) =>
        c.id === t.id ? { ...c, done: !c.done } : c,
      ),
    })
  }
/>
```

Objek lamaran baru dibentuk dengan spread. `map` menghasilkan array baru dan hanya item yang cocok ID-nya yang dibuat ulang dengan nilai done terbalik. Penghapusan memakai filter; penambahan memakai array spread. Data lamaran lain tetap menggunakan nilai sebelumnya.

Riwayat juga ditambah melalui array baru. Log otomatis mencatat pembuatan dan perpindahan status; input catatan manual memungkinkan pengguna menyimpan persiapan tambahan.

### 7.4 Cara membuktikan dan screenshot

1. Dari Wishlist, pilih **Sudah melamar** dan isi CV/tanggal.
2. Lanjut ke **Seleksi CV**, lalu **Interview** dengan jadwal.
3. Tambahkan dua checklist dan centang satu.
4. Buka **Riwayat**, tambahkan catatan, dan tunjukkan log setiap perpindahan.

**SS 09 — Target APPLIED memunculkan CV dan tanggal saat status masih Wishlist.**

![Input kondisional saat memperbarui status ke APPLIED](docs/screenshots/09-transisi-applied.jpg)

**SS 10 — Checklist 1/2 selesai dengan progress bar.**

![Checklist persiapan dan progress satu dari dua](docs/screenshots/10-checklist-progress.jpg)

**SS 11 — Riwayat dari wishlist sampai interview beserta catatan manual.**

![Activity log perubahan status dan catatan](docs/screenshots/11-activity-log.jpg)

## 8. Pembuktian soal 5 — Interview timer

### 8.1 Requirement dan cara kerja kode

Bukti: [Timer.tsx](src/components/Timer.tsx#L2).

| Requirement | Implementasi |
| --- | --- |
| Minimal lima pertanyaan | Array questions berisi lima pertanyaan IT/magang |
| Countdown 02:00 | State sec dimulai dari 120 detik |
| Start/Pause | Tombol Mulai/Jeda mengubah run |
| Reset | Menghentikan run dan mengembalikan sec ke 120 |
| Soal berikutnya | Memindahkan indeks, memanggil reset, dan kembali ke pertanyaan pertama setelah kelima |
| Cleanup saat unmount | Effect mengembalikan fungsi clearInterval |

```tsx
const [i, question] = useState(0),
  [sec, time] = useState(120),
  [run, start] = useState(false);
useEffect(() => {
  if (!run) return;
  const timer = setInterval(() => time((s) => Math.max(0, s - 1)), 1000);
  return () => clearInterval(timer);
}, [run]);
useEffect(() => {
  if (sec === 0) start(false);
}, [sec]);
function reset() {
  start(false);
  time(120);
}
```

Interval dibuat hanya ketika run bernilai true. Functional update menggunakan detik sebelumnya dan membatasi nilai minimum 0. Cleanup dipanggil saat run berubah atau Timer unmount. Detail memasang `<Timer />` hanya ketika tab latihan aktif, sehingga keluar tab/detail menjalankan cleanup komponen tersebut.

### 8.2 Cara membuktikan dan screenshot

1. Buka detail → **Latihan interview** → **Mulai**.
2. Setelah hitungan berkurang, klik **Jeda**.
3. Coba Reset dan Soal berikutnya.
4. Mulai lagi, pindah ke tab Persiapan, lalu buka tab latihan kembali.

**SS 12 — Waktu sudah berkurang menjadi 01:50 dan sedang dijeda.**

![Countdown interview setelah berjalan dan dijeda](docs/screenshots/12-timer-interview.jpg)

**SS 13 — Setelah panel unmount dan dibuka kembali, waktu awal 02:00.**

![Timer kembali ke dua menit setelah panel dibuka ulang](docs/screenshots/13-timer-setelah-unmount.jpg)

Dua gambar menunjukkan perubahan state dan inisialisasi ulang. Pembersihan interval dibuktikan oleh return clearInterval pada source; kestabilan laju detik dapat ditunjukkan langsung saat demo.

## 9. Pembuktian soal 6 — Undo dan localStorage

### 9.1 Penyimpanan melalui custom hook

Bukti: [useLocalStorage.ts](src/hooks/useLocalStorage.ts#L2).

```ts
import { useEffect, useState } from "react";
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, set] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Browser storage can be unavailable in private mode. */
    }
  }, [key, value]);
  return [value, set] as const;
}
```

Lazy initializer membaca key hanya ketika state awal dibuat. Jika JSON tidak dapat dibaca, hook memakai initial. Effect menulis ulang JSON ketika key atau value berubah. Hook mengembalikan state dan setter dengan tipe generik.

| Key | Isi |
| --- | --- |
| amu.applications.v1 | Seluruh objek lamaran beserta checklist dan activityLogs |
| amu.skills.v1 | Daftar skill pengguna |

localStorage mengikuti origin. Gunakan browser, hostname, dan port yang sama untuk memeriksa persistensi. Berpindah dari localhost ke 127.0.0.1 atau dari port development ke preview memakai area penyimpanan yang berbeda.

### 9.2 Undo lima detik dan pembersihan timeout

Ref timeout dibuat pada [App.tsx](src/App.tsx#L22). Kode hapusnya:

```tsx
function remove(a: Application) {
  if (timer.current) clearTimeout(timer.current);
  store((all) => all.filter((x) => x.id !== a.id));
  undo(a);
  timer.current = setTimeout(() => undo(null), 5000);
  navigate("Lamaran saya");
}
```

Objek lamaran lengkap disimpan pada removed. Saat penghapusan kedua terjadi, timeout lama dibersihkan terlebih dahulu agar toast terbaru tetap mempunyai jendela lima detik. Tombol Urungkan membersihkan timeout, memasukkan kembali objek melalui add, dan menutup toast. Objek yang dipulihkan termasuk checklist serta activityLogs, bukan hanya nama/posisi.

### 9.3 Cara membuktikan dan screenshot

1. Buat checklist 1/2 dan catatan, refresh, lalu buka lagi detail lamaran.
2. Hapus lamaran tersebut dan klik **Urungkan** sebelum lima detik.
3. Buka kembali detail dan riwayat.
4. Untuk uji dua penghapusan berurutan, gunakan data latihan tambahan; hapus pertama, tunggu sekitar dua detik, hapus kedua, lalu periksa bahwa toast kedua tetap aktif setelah batas toast pertama. Undo berlaku pada lamaran terakhir yang dihapus.

**SS 14 — Checklist 1/2 masih utuh setelah refresh.**

![Checklist dan status tetap tersimpan setelah refresh](docs/screenshots/14-checklist-setelah-refresh.jpg)

**SS 17 — Toast penghapusan dengan tombol Urungkan.**

![Toast Undo lima detik setelah lamaran dihapus](docs/screenshots/17-toast-undo.jpg)

**SS 18 — Lamaran yang dipulihkan kembali dengan checklist 1/2.**

![Detail lamaran dan checklist setelah Undo](docs/screenshots/18-lamaran-setelah-undo.jpg)

Catatan manual juga ditemukan kembali pada tab Riwayat setelah refresh dan Undo dalam sesi dokumentasi.

## 10. Pembuktian soal 7 — Statistik dan comparator

### 10.1 Lima statistik sebagai derived state

Bukti: [Stats.tsx](src/components/Stats.tsx#L21).

| Statistik | Perhitungan pada source |
| --- | --- |
| Total lamaran | apps.length, termasuk Wishlist |
| Response rate | Banyak SCREENING/INTERVIEW/OFFER/REJECTED ÷ banyak lamaran selain WISHLIST × 100 |
| Interview rate | Banyak lamaran selain WISHLIST yang punya interviewDateTime ÷ banyak lamaran selain WISHLIST × 100 |
| Rawan ghosting | apps.filter(ghost).length |
| Total offer | Banyak status OFFER |

PDF menentukan lima kartu tetapi tidak merinci penyebut response/interview rate; tabel menjelaskan rumus implementasi. Jika penyebut 0, aplikasi menampilkan 0%. Hasil statistik berupa variabel perhitungan saat render. State terpisah pada Stats hanya digunakan untuk pilihan Offer A dan B.

### 10.2 Rumus comparator

Bukti: [metrics pada Stats.tsx](src/components/Stats.tsx#L35).

```ts
const metrics = (v: Application) => {
  const money =
      (v.salaryOffer / Math.max(a.salaryOffer, b?.salaryOffer || 0)) * 50,
    mode = { Hybrid: 75, Remote: 100, Onsite: 50 }[v.workMode] * 0.25,
    skill = match(v.requiredSkills, skills).score * 0.25;
  return { money, mode, skill, sum: money + mode + skill };
};
```

Gaji dinormalisasi terhadap gaji tertinggi dari **dua offer yang sedang dibandingkan**. Gaji menyumbang maksimum 50 poin; mode kerja dan skill masing-masing 25 poin. Pilihan B mengecualikan offer yang sedang dipilih pada A. Jika total sama, source menampilkan Skor setara.

### 10.3 Contoh data dan pembuktian angka

Profil skill: React, TypeScript, CSS, Docker.

| Komponen | Nusantara Cloud | Lintas Digital |
| --- | ---: | ---: |
| Gaji | Rp4.500.000 | Rp6.000.000 |
| Mode | Hybrid (75) | Remote (100) |
| Skill match | 100% | 67% |
| Kontribusi gaji | 4,5/6 × 50 = 37,50 | 6/6 × 50 = 50,00 |
| Kontribusi mode | 75 × 0,25 = 18,75 | 100 × 0,25 = 25,00 |
| Kontribusi skill | 100 × 0,25 = 25,00 | 67 × 0,25 = 16,75 |
| Total sebelum format | 81,25 | 91,75 |
| Total tampilan | **81,3** | **91,8** |

Subskor pada kartu diformat ke satu desimal, sedangkan total dijumlahkan dari nilai perhitungan asli sebelum diformat. Karena itu, subskor 18,75 tampil sebagai 18.8 dan 16,75 tampil sebagai 16.8 pada screenshot.

### 10.4 Cara membuktikan dan screenshot

1. Buka Statistik ketika offer kurang dari dua untuk menunjukkan empty state.
2. Dari INTERVIEW, ubah dua lamaran menjadi **Dapat offer**. Isi gaji dan mode seperti tabel.
3. Pilih keduanya di comparator dan jelaskan hasil 81,3 vs 91,8.

**SS 19 — Pesan ketika jumlah offer belum mencukupi.**

![Empty state ketika belum tersedia dua offer](docs/screenshots/19-comparator-kosong.jpg)

**SS 20 — Lima kartu statistik, rincian offer, total berbobot, dan rekomendasi.**

![Statistik dan perbandingan dua offer](docs/screenshots/20-statistik-comparator.jpg)

Pada screenshot, total lamaran 3, response/interview rate 67%, rawan ghosting 1, dan offer 2. Dua offer mempunyai jadwal interview dari tahap sebelumnya; satu lamaran lainnya masih APPLIED dan rawan ghosting.

## 11. Urutan 10 testcase sesuai modul

Gunakan [panduan lengkap](PANDUAN_RUN_DEMO.md) untuk urutan pengisian dua lamaran yang tidak saling bertabrakan dengan kebutuhan testcase sebelumnya. Tabel berikut memetakan nomor testcase, bukti kode, dan dokumentasi yang tersedia.

| No. | Testcase modul | Yang dilakukan saat demo | Bukti |
| --- | --- | --- | --- |
| 1 | Fetch & Offline Error | Pilih Remotive, lihat loading/hasil; DevTools → Network → Offline → Muat ulang; tunjukkan error, retry, dan fallback | SS 23 membuktikan hasil live; penanganan error ada di Explore dan jobService; langkah offline di bawah |
| 2 | Skill Match Live | Tambah Docker pada tiga skill awal | SS 01 → SS 02: 75% → 100% |
| 3 | Debounce Search | Ketik Frontend dengan cepat, berhenti sekitar 400 ms | SS 21 dan useDebounce(word, 400) |
| 4 | Anti-Duplikat & Focus | Simpan lowongan, input company/role sama, submit | SS 03–05: disabled, penolakan duplikat, dan fokus field |
| 5 | State Machine | WISHLIST → APPLIED → SCREENING → INTERVIEW | SS 09, SS 11, tabel transitions, dan guard Detail |
| 6 | Simulasi Ghosting | Klik Simulasi +15 hari pada APPLIED | SS 06–08 dan statistik ghosting SS 20 |
| 7 | Bentrok Interview | Dua jadwal berselisih 30 menit, lalu filter Wishlist | SS 15 → SS 16: banner tetap muncul ketika daftar 0 |
| 8 | Checklist & Refresh | Tambah dua tugas, centang satu, refresh | SS 10 → SS 14: 1/2 tetap tersimpan |
| 9 | Timer Cleanup | Start/Pause/Reset/Next, keluar dan buka latihan kembali | SS 12–13 serta cleanup clearInterval |
| 10 | Undo & Comparator | Hapus dan Undo dalam lima detik; siapkan dua OFFER | SS 17–18 dan SS 19–20 |

### Langkah khusus pembuktian error/offline

1. Jalankan melalui Vite dan pilih **Remotive API**.
2. Buka **F12 → Network** dan aktifkan **Disable cache** selama DevTools terbuka.
3. Pilih **Offline**, lalu tekan **Muat ulang** pada aplikasi.
4. Tunjukkan **Lowongan belum bisa dimuat**, **Coba lagi**, dan **Pakai data lokal**.
5. Kembalikan koneksi ke **No throttling**, lalu pilih fallback lokal untuk melanjutkan demo.

Sesi screenshot membuktikan request live yang berhasil. Kondisi Offline melalui DevTools menjadi prosedur uji manual tambahan; tidak ada screenshot error buatan. Untuk melengkapi bukti tersebut di repository, simpan hasil screenshot sendiri pada docs/screenshots/ dan tambahkan tautannya di bagian ini.

## 12. Pembuktian React, hooks, dan hasil pemeriksaan

### 12.1 Jawaban singkat ketika diminta menjelaskan kode

| Pertanyaan | Penjelasan yang ditunjukkan |
| --- | --- |
| Di mana React-nya? | main.tsx memakai createRoot/StrictMode; App dan komponen menggunakan JSX serta hooks |
| Props vs state? | apps/skills/callback dikirim sebagai props; input, pilihan halaman, timer, dan data tersimpan dikelola sebagai state |
| Mengapa custom hooks? | Logika penyimpanan dan debounce dibungkus agar dapat dipakai ulang dengan tipe generik |
| Mengapa useRef? | Mengakses elemen form untuk focus dan menyimpan timeout ID yang bertahan antar-render |
| Mengapa derived state? | Skor, badge, konflik, dan statistik selalu dihitung dari data terkini sehingga tidak memerlukan sinkronisasi state hasil terpisah |
| Bukti immutable? | Checklist menggunakan spread/map/filter; activity log memakai array baru |
| Mengapa perlu cleanup? | Request lama dibatalkan, timeout lama dibersihkan, dan interval dihentikan saat komponen/effect tidak aktif |
| Mengapa TypeScript? | Union status/mode dan interface memeriksa kesesuaian data serta parameter saat kompilasi |
| Mengapa banner di App? | App mempunyai seluruh apps, sehingga pengecekan konflik tidak bergantung pada filter Tracker |

### 12.2 Hasil command yang benar-benar dijalankan

| Pemeriksaan | Hasil |
| --- | --- |
| Instalasi bersih npm ci | Berhasil |
| npx tsc --noEmit | Exit 0 pada konfigurasi root |
| npm run typecheck | Lolos untuk konfigurasi aplikasi dan Vite |
| npm run build | Lolos dan menghasilkan bundle dist/ |
| npm run lint | Exit 0, dengan dua warning set-state-in-effect pada Explore dan Timer |
| npm run test:logic | **17 pemeriksaan lulus** |

Tujuh belas pemeriksaan mencakup skill 75%/100%, kapital/spasi, required skills kosong, normalisasi identitas, tepat/melewati 14 hari, bentrok 30/59/60 menit, status OFFER di luar perhitungan konflik, serta aturan status final dan GHOSTED. Output tersedia pada [checks.txt](docs/test-results/checks.txt).

Sesi antarmuka berikutnya menghasilkan 23 screenshot aktual. Bukti ini menunjukkan keadaan yang terlihat dan alur yang dijalankan; pengukuran waktu debounce/interval secara presisi serta dua penghapusan berurutan dapat ditunjukkan langsung mengikuti langkah demo. Penjelasan cakupan tiap bukti tersedia di [ui-checks.md](docs/test-results/ui-checks.md).

### 12.3 Catatan penggunaan data

- Screenshot menggunakan data latihan dari dataset lokal dan form aplikasi; gambar live API diambil ketika sumber Remotive dipilih.
- Seluruh gambar diambil dari aplikasi hasil build. Screenshot sebelumnya dalam folder referensi desain bukan pengganti bukti aplikasi ini.
- Data contoh pada screenshot tersimpan pada browser dokumentasi. Pengguna yang membuka project pada browser baru akan memulai dengan skill default dan daftar lamaran kosong.
- Fitur bonus seperti export/import dan dark mode tidak disertakan dalam cakupan fitur yang didokumentasikan.

## 13. Upload GitHub dan penanganan kendala

### 13.1 Agar README dan screenshot muncul di GitHub

1. Ekstrak ZIP terbaru.
2. Buat repository **public** bernama **pweb-react-p01-2026**.
3. Upload **isi folder project** ke root repository, termasuk README.md, source, konfigurasi, dokumentasi, dan **folder docs/screenshots/**.
4. Pastikan README.md langsung berada di root, bukan di dalam satu folder tambahan.
5. Commit perubahan dan buka README di halaman repository. Tautan source dan gambar memakai path relatif sehingga mengikuti isi repository.
6. Kumpulkan URL melalui [form pengumpulan pada soal](https://its.id/m/SubmitPemweb2026).

File README yang diunduh sendiri membutuhkan folder screenshot tersebut pada posisi yang sama. ZIP terbaru sudah memuat pasangan README dan seluruh gambar. Panduan GitHub lengkap: [UPLOAD_GITHUB.md](UPLOAD_GITHUB.md).

### 13.2 Troubleshooting

| Gejala | Langkah |
| --- | --- |
| node/npm tidak dikenali | Pasang Node.js lalu buka ulang VS Code dan terminal |
| npm.ps1 diblokir | Gunakan npm.cmd atau terminal Command Prompt |
| ENOENT package.json | Masuk ke folder yang langsung berisi package.json |
| Vite belum tersedia | Jalankan npm ci dari folder project |
| Remotive error | Klik Coba lagi atau Pakai data lokal |
| Hanya dua lowongan terlihat | Klik Lihat semua lowongan |
| Data berbeda setelah pindah alamat | Gunakan browser, hostname, dan port yang sama |
| Offer comparator kosong | Siapkan dua lamaran berstatus OFFER dan gaji positif |
| Status akhir tidak memiliki pilihan | OFFER/REJECTED final sesuai aturan |
| Gambar README tidak tampil | Upload folder docs/screenshots/ beserta isi JPG dan pertahankan nama file |

Seluruh anggota perlu memahami bagian yang dikerjakan serta siap menjelaskan state, hooks, dan modifikasi kecil saat mini live coding. Revisi requirement yang diumumkan asisten tetap menjadi acuan tugas.
