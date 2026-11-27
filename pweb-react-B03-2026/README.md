# Aku Mw Magang

**Praktikum Modul 5 - Pemrograman Website 2026 | Kelompok B03**

Frontend React untuk mencari lowongan magang, melacak lamaran, menyiapkan interview, dan membandingkan offer.

## Dokumentasi

- [Laporan praktikum lengkap](LAPORAN.md)
- [Panduan run dari awal dan 10 testcase demo](PANDUAN_RUN_DEMO.md)
- [Cara upload ke GitHub](UPLOAD_GITHUB.md)
- [Hasil pemeriksaan source dan logika](docs/test-results/checks.txt)

## Menjalankan di Windows

Ekstrak seluruh ZIP dan buka folder yang langsung berisi `package.json` di VS Code. Gunakan Node.js 24 dan npm, lalu buka **Terminal > New Terminal**:

```powershell
npm ci
npm run dev
```

Buka alamat yang dicetak terminal, biasanya `http://localhost:5173/`. Biarkan terminal berjalan. Gunakan Ctrl+C untuk menghentikan server. Pada penggunaan berikutnya cukup jalankan `npm run dev`.

Jika PowerShell menolak `npm.ps1`, gunakan `npm.cmd ci` dan `npm.cmd run dev` atau terminal Command Prompt.

## Pemeriksaan

```powershell
npm run typecheck
npm run build
npm run lint
npm run test:logic
```

Untuk melihat hasil produksi:

```powershell
npm run preview
```

Typecheck dan build lolos. Pemeriksaan logika berisi 17 kasus yang lulus. Lint selesai dengan dua warning pada penggunaan efek di Explore dan Timer; rincian tersedia pada log pemeriksaan.

## Fitur

1. Profil skill, API/fallback lokal, debounce 400 ms, filter, match score, dan wishlist.
2. Form manual terkontrol, anti-duplikat, input kondisional, dan auto-focus melalui useRef.
3. Pipeline, filter gabungan, ghosting 14 hari, simulasi 15 hari, dan bentrok interview.
4. Detail, state machine, checklist immutable, dan activity log.
5. Latihan interview lima pertanyaan dengan timer dua menit dan cleanup.
6. Undo lima detik serta persistensi applications dan skills melalui custom hook.
7. Lima statistik dan perbandingan dua offer dengan bobot gaji/mode/skill 50/25/25.

## Teknologi dan data

React 19, TypeScript strict, Vite, dan CSS. Dependency runtime hanya React dan React DOM. State, fetch, form, dan penyimpanan menggunakan hooks bawaan serta custom hooks.

Sumber awal adalah 15 lowongan lokal. Dua kartu ditampilkan dahulu; klik **Lihat semua** untuk membuka sisanya. Remotive API dapat dipilih pada panel **Skill saya**. Data lamaran dan skill tersimpan di localStorage browser pada origin yang digunakan.

Repository sesuai ketentuan soal bernama **pweb-react-p01-2026** dan harus **public**. Setelah mengekstrak ZIP, upload isi folder project ke root repository. Langkah lengkap ada pada [panduan GitHub](UPLOAD_GITHUB.md).
