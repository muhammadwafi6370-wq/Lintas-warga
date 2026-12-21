# LINTAS WARGA — Portal Berita

Website portal berita berbasis HTML + CSS + Vanilla JavaScript. Tanpa React, tanpa Node.js, tanpa build. Bisa dikelola sepenuhnya dari HP Android lewat GitHub Pages.

## Cara Deploy dari HP

1. Buka github.com/signup di Chrome HP, daftar akun.
2. Buka github.com/new, bikin repo bernama lintas-warga, centang Public, klik Create repository.
3. Klik Add file > Create new file. Buat 5 file: index.html, style.css, script.js, data.js, README.md.
4. Untuk tiap file: ketik nama file di kolom atas, paste kode, scroll bawah, klik Commit changes.
5. Aktifkan GitHub Pages: Settings > Pages > Source: Deploy from a branch > main > /(root) > Save.
6. Buka https://USERNAME.github.io/lintas-warga/ (ganti USERNAME dengan username GitHub lo).

## Cara Edit Artikel dari HP

1. Buka repo lintas-warga di GitHub.
2. Klik file data.js.
3. Klik ikon pensil (Edit).
4. Tambahkan objek artikel baru di dalam array ARTICLES.
5. Commit changes. Website otomatis update dalam 1-2 menit.

## Fitur

- Homepage dengan hero article, berita unggulan, berita terbaru, terpopuler
- Breaking news ticker
- Pencarian live
- Filter kategori (10 kategori)
- Detail artikel lengkap dengan modal dan related articles
- Bookmark artikel (localStorage)
- Share WhatsApp + Copy Link
- Dark mode / Light mode (localStorage)
- Reading progress bar
- Back to top button
- Responsive mobile-first
- 30 artikel demo siap tampil
- Konten ditandai DEMO

## Kategori

Nasional, Daerah, Politik, Ekonomi, Teknologi, Olahraga, Hiburan, Lifestyle, Pendidikan, Dunia.

## Kustomisasi

- Ganti foto: edit field image di data.js
- Ganti warna: edit --red di style.css
- Ganti logo: edit .logo-mark dan .logo-text di index.html
- Tambah kategori: edit CATS array di data.js
