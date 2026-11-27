# Catatan dokumentasi antarmuka

Dokumentasi memakai aplikasi yang dijalankan dari folder hasil build `dist/` source project saat ini. Data dibuat melalui tombol dan form aplikasi. Screenshot disimpan sebagai JPG hasil tangkapan browser, tanpa menggambar ulang antarmuka atau memodifikasi tulisan pada gambar.

## Cakupan yang teramati

| Bagian | Perilaku yang dijalankan | Screenshot |
| --- | --- | --- |
| Profil skill | Tiga skill awal, tambah Docker, skor Frontend Intern 75% menjadi 100% | 01, 02 |
| Wishlist | Simpan dua lowongan dan amati tombol disabled | 03 |
| Duplikat | Input company/role yang sama dengan kapital berbeda, ditolak dan fokus ke perusahaan | 04 |
| Form APPLIED | CV/tanggal muncul; submit tanpa tanggal ditolak dan fokus ke tanggal | 05 |
| Ghosting | Buat lamaran APPLIED, klik simulasi 15 hari, amati badge dan filter | 06, 07, 08 |
| Status | Wishlist ke APPLIED, SCREENING, lalu INTERVIEW dengan input wajib | 09, 11 |
| Checklist | Tambah dua item, centang satu, progress 1/2 | 10 |
| Activity log | Riwayat otomatis dan catatan manual | 11 |
| Timer | Mulai hingga 01:50, Jeda, Reset, soal berikutnya, pindah tab, lalu buka ulang | 12, 13 |
| Persistensi | Refresh, buka ulang lamaran; checklist tetap 1/2 dan catatan tetap ditemukan | 14 |
| Konflik | Interview 10:00 dan 10:30 pada tanggal sama; banner tetap saat filter Wishlist menghasilkan 0 | 15, 16 |
| Undo | Hapus lamaran dan klik Urungkan; checklist serta catatan kembali | 17, 18 |
| Comparator kosong | Buka statistik ketika offer belum mencukupi | 19 |
| Comparator terisi | Dua offer Rp4,5 juta/Hybrid dan Rp6 juta/Remote; skor 81,3 dan 91,8 | 20 |
| Pencarian | Keyword Frontend menampilkan satu lowongan | 21 |
| Empty state | Keyword tanpa hasil memunculkan pesan kosong | 22 |
| Live API | Pilih Remotive dan lihat daftar response aktual | 23 |

Nama file dan hash gambar/bundle tercatat pada [ui-captures.json](ui-captures.json). Untuk melihat seluruh gambar dengan penjelasan kode, buka [README](../../README.md).

## Cara menafsirkan bukti

- Gambar menunjukkan kondisi antarmuka yang terlihat pada saat ditangkap. Lama debounce 400 ms dan interval 1000 ms ditentukan pada source; tangkapan statis tidak menjadi pengukuran waktu presisi.
- Panel timer dibuka ulang dan kembali ke 02:00. Cleanup interval juga dapat diperiksa pada return clearInterval di Timer.tsx.
- Pengujian tanggal dilakukan melalui input tanggal browser dan event keyboard normal, sehingga state React menerima perubahan tanggal sebelum submit.
- Request live berhasil pada sesi ini. Kondisi error akibat Offline melalui DevTools tidak diambil dalam screenshot. Prosedur pembuktiannya tersedia pada testcase 1 di README dan panduan demo.
- Uji dua penghapusan berturut-turut disediakan sebagai langkah demo tambahan. Source App.tsx memperlihatkan clearTimeout terhadap timeout sebelumnya sebelum membuat timeout baru.
- Tujuh belas pemeriksaan helper dan command kompilasi/build disimpan terpisah pada checks.txt dan checks.json.

Data dokumentasi memakai tiga lamaran: Nusantara Cloud, Lintas Digital, dan Garuda FinTech. Dua lamaran pertama mencapai OFFER; Garuda FinTech tetap APPLIED dengan timestamp simulasi ghosting. Data browser dokumentasi tidak diimpor otomatis ketika pengguna membuka project pada browser lain.
