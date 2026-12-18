# Pilih Foto Elemen 3

Halaman pemilihan foto: tiap anggota memilih 1 foto grup dan 2 foto sektornya. Hasilnya 5 foto grup dan 2 foto per sektor dengan suara terbanyak.

- `index.html`: halaman yang tampil di GitHub Pages
- `config.js`: alamat server
- `Kode.gs`: server Google Apps Script, menyimpan suara ke Google Sheet

## Memasang server

1. Buka https://sheets.new dengan akun Google Anda, lalu klik **Ekstensi > Apps Script**.
2. Ganti seluruh isi `Kode.gs` di sana dengan isi `Kode.gs` dari repo ini. Simpan.
3. Pilih fungsi **siapkan**, klik **Jalankan**, dan beri izin.
4. Klik **Terapkan > Deployment baru > Aplikasi web**. Jalankan sebagai **Saya**, akses **Siapa saja**.
5. Salin URL yang berakhiran `/exec` ke `config.js`.

## Mengaktifkan GitHub Pages

**Settings > Pages > Deploy from a branch > main, / (root) > Save**.

## Selama pemilihan

- Tab **Suara**, **Status**, dan **Hasil** di Google Sheet terisi otomatis.
- Untuk menutup pemilihan, ubah sel B1 di tab **Pengaturan** menjadi `TIDAK`.
