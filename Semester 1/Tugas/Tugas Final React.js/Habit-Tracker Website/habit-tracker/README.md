# Habit Tracker

Aplikasi web **Habit Tracker** dibuat untuk membantu pelajar, mahasiswa, dan pekerja muda mencatat kebiasaan rutin harian/mingguan, memantau status penyelesaian, serta menyorot prioritas **Target Mingguan** secara konsisten.

## Fitur
- **Dashboard (`/`)**: Menampilkan tujuan aplikasi, progress bar penyelesaian, 3 kartu statistik (`Total Kebiasaan`, `Selesai`, `Target Mingguan`), dan 1 grafik batang Chart.js per kategori yang berubah otomatis sesuai data.
- **Explore (`/explore` & `/explore/:id`)**: Daftar kebiasaan dinamis, pencarian nama, filter kategori/status, halaman detail per `:id`, serta panel inspirasi tugas eksternal dari API publik JSONPlaceholder (dengan status `loading`, data hasil, dan pesan `error` saat gagal).
- **Kelola (`/manage`)**: Satu form terkontrol (`value` dan `onChange`) untuk tambah dan edit dengan validasi input, toggle prioritas mingguan, serta hapus item dengan konfirmasi.
- **Fitur unik**: Penanda **Target Mingguan** (`weeklyGoal`) untuk memprioritaskan kebiasaan utama minggu berjalan.
- **About (`/about`) & Not Found (`*`)**: Penjelasan tujuan aplikasi, informasi pembuat yang aman dibagikan, indikator navigasi aktif, halaman 404 dengan tautan kembali, dan tata letak responsif untuk ponsel serta desktop.

## Tech stack
- React + JavaScript/JSX
- Vite
- Tailwind CSS
- React Router DOM
- Chart.js & `react-chartjs-2`
- Native `fetch()` dan `localStorage` (melalui custom hook `useLocalStorage`)

## Cara menjalankan
1. Clone repository ke komputer lokal.
2. Jalankan `npm install`.
3. Jalankan `npm run dev` untuk mode pengembangan.
4. Untuk memeriksa hasil produksi secara lokal, jalankan `npm run build` lalu `npm run preview`.

## Screenshot dan demo
![Tampilan utama Habit Tracker](docs/screenshot.png)
- Demo online: `[URL-DEPLOY-VERCEL-ATAU-NETLIFY]`
- Slide deck proyek: `[URL-ATAU-PATH-SLIDE-DECK]`
- Rekaman presentasi: `[URL-REKAMAN-JAM-DEV]`

## Dokumen
- [Rancangan proyek](DESIGN.md)
- [Catatan penggunaan AI](AI-LOG.md)

## Self-assessment
- [ ] Isi form dengan data valid. Item baru tampil dan dapat dibuka di halaman detail.
- [ ] Kirim input kosong atau tidak valid. Aplikasi menampilkan pesan dan tidak menyimpan perubahan.
- [ ] Edit dan hapus satu item. Periksa juga bahwa membatalkan konfirmasi hapus mempertahankan item.
- [ ] Coba search dan filter sendiri-sendiri dan bersama. Periksa pesan saat hasilnya kosong.
- [ ] Refresh setelah perubahan CRUD. Periksa daftar, kartu statistik, dan grafik.
- [ ] Uji API saat normal dan saat request gagal. Periksa pesan loading/error dan fungsi CRUD lokal.
- [ ] Buka langsung URL detail dan refresh pada URL produksi. Jika browser mendapat 404 dari server, cek konfigurasi fallback hosting ke `index.html`.
- [ ] Buka rute yang tidak tersedia dan ID yang tidak ada. Pastikan pengguna bisa kembali.
- [ ] Coba layar ponsel dan desktop, periksa console, lalu jalankan `npm run build` dan `npm run preview`.
- [ ] Deploy ke Vercel atau Netlify dengan build command `npm run build` dan output `dist`. Buka URL produksi dari browser baru dan uji kembali alur utama.
- [ ] Pastikan repo GitHub berisi kode sumber versi demo dan dapat dibuka oleh mentor. Cantumkan URL demo di `README.md`.
- [ ] Siapkan slide deck proyek, rekam presentasi individu lewat Jam.dev, lalu pastikan mentor bisa membuka slide dan memutar rekamannya.