STREET PHOTOGRAPHY — WEBSITE GALERI (CREATED BY CAKRA HIKARI)

ISI:
- index.html: beranda dan daftar album
- album.html: halaman foto per album
- albums.js: data album dan daftar foto
- app.js / style.css: fungsi dan desain

PENTING SEBELUM DIPUBLIKASIKAN:
1. Buka albums.js dan ganti data contoh. Foto contoh dari Unsplash hanya placeholder.
2. Gunakan foto preview yang sudah diberi watermark, bukan file original.
3. Ganti 628XXXXXXXXXX di app.js dengan nomor WhatsApp kamu (format internasional, tanpa +).
4. Tambahkan album baru sebagai objek baru di array `albums`. `id` harus unik.
5. Uji tautan album, foto, dan tombol WhatsApp sebelum membagikan.

FORMAT DATA ALBUM:
{
 id: "sunmori-nama-lokasi",
 title: "SUNMORI NAMA LOKASI",
 date: "2026-12-25",
 location: "Nama lokasi",
 description: "Deskripsi singkat",
 cover: "URL foto cover",
 photos: ["URL preview 1", "URL preview 2"]
}

HOSTING GRATIS:
- Cara mudah: buat akun GitHub, buat repository public bernama cakra-hikari-gallery, upload seluruh isi folder ini, lalu aktifkan Settings > Pages > Deploy from a branch > main > /(root). Alamat gratis biasanya https://USERNAME.github.io/cakra-hikari-gallery/
- Alternatif lebih mudah: Netlify Drop (https://app.netlify.com/drop), seret folder website ke halaman tersebut. Netlify akan memberi alamat *.netlify.app.

CATATAN PRIVASI & PENJUALAN:
Website ini adalah galeri preview publik. Jangan unggah file Full HD/original ke folder publik. Simpan file original di penyimpanan pribadi; kirim setelah pembayaran/konfirmasi melalui WhatsApp. Watermark pada gambar harus sudah tertanam pada file preview sebelum diunggah. Website statis ini belum memiliki panel admin atau pembayaran otomatis; penambahan album dilakukan dengan mengedit albums.js lalu upload ulang.
