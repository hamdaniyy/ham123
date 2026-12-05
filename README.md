# My Little World — Website Profil Pribadi

Website statis lengkap untuk GitHub Pages. Semua alamat CSS, JavaScript, gambar, dan audio menggunakan path relatif (`./...`) sehingga dapat berjalan di repository GitHub Pages berbentuk project site.

## Struktur folder

```text
My-Little-World/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── config.js
│   └── main.js
└── assets/
    ├── images/
    │   ├── profile-main.svg
    │   ├── profile-about.svg
    │   └── gallery-1.svg ... gallery-6.svg
    └── audio/
        └── what-if-i-call.mp3
```

## Cara memasang di GitHub

1. Ekstrak ZIP ini.
2. Buka repository `hamdaniyy/hamdaniyy123.github.io`.
3. Upload **isi folder `My-Little-World`**, bukan folder luarnya, ke root repository (sejajar dengan `index.html`).
4. Pastikan pilihan branch publikasi GitHub Pages adalah `main` dan folder `/ (root)` pada **Settings → Pages**.
5. Tunggu proses deployment selesai, lalu muat ulang website dengan `Ctrl + F5`.

## Cara mengubah data diri

Buka `js/config.js`. Ubah bagian `profile`:
- `name`, `fullName`
- `birth`, `hobby`, `dream`
- `nim`, `skill`
- `bio`, `tagline`, `quote`

## Cara mengganti foto

Masukkan foto JPG/PNG/WebP ke `assets/images/`, lalu ubah path `mainPhoto`, `aboutPhoto`, dan `gallery[].image` di `js/config.js`.

Contoh: `"./assets/images/foto-saya.jpg"`

Nama file harus sama persis, termasuk huruf besar/kecil.

## Cara mengganti musik

Ganti file `assets/audio/what-if-i-call.mp3` dengan file MP3 milikmu (nama file harus sama), atau ubah `music.file` di `js/config.js`.

Catatan: browser tidak mengizinkan musik otomatis diputar tanpa interaksi pengguna. Tekan tombol Play pada pemutar audio.

## Catatan penting

- File SVG di `assets/images/` adalah gambar placeholder agar tampilan tidak kosong. Ganti dengan foto kamu sendiri.
- Jika ingin memakai foto dari repository lama (misalnya `3.jpeg`, `4.jpeg`, dan seterusnya), unggah foto-foto tersebut ke `assets/images/`, kemudian sesuaikan daftar `gallery` di `js/config.js`.
- Pastikan `index.html`, `css`, `js`, dan `assets` berada di root repository, bukan di dalam folder tambahan.
