# DESIGN — Habit Tracker

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan: Pengguna sering lupa menjaga konsistensi kebiasaan kecil sehari-hari dan kesulitan melihat progres mingguan secara sekilas.
- Pengguna utama: Pelajar, mahasiswa, atau pekerja muda yang ingin membangun rutinitas harian/mingguan dengan antarmuka yang ringkas.
- Aksi utama pengguna: Melihat ringkasan progres, mencari/memfilter kebiasaan, membuka detail kebiasaan, menambah/mengedit/menghapus kebiasaan, serta menandai target mingguan.

## Fitur
- Fitur wajib yang akan saya buat:
  - Dashboard dengan 3 kartu statistik dan 1 grafik Chart.js dari data kebiasaan lokal.
  - Halaman Explore dengan daftar dinamis, pencarian nama, filter kategori/status, dan halaman detail per ID.
  - Halaman Kelola dengan satu form terkontrol (tambah & edit), validasi input, dan hapus dengan konfirmasi.
  - Halaman About, indikator navigasi aktif, halaman Not Found, dan panel inspirasi tugas dari API publik tanpa API key (`fetch` + `useEffect` dengan status loading, hasil, dan error).
  - Penyimpanan persisten via custom hook `useLocalStorage` dan minimal 5 komponen reusable (`Navbar`, `StatCard`, `HabitCard`, `HabitForm`, `SearchBar`).
- Fitur unik pilihan saya: Penanda **Target Mingguan** (`weeklyGoal`) agar pengguna dapat menyorot kebiasaan prioritas untuk minggu berjalan dan memantau jumlahnya.
- Tambahan jika semua fitur wajib sudah lolos uji: Tombol reset filter cepat atau urutan berdasarkan target mingguan.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| `/` | Kalimat tujuan aplikasi, 3 kartu statistik, 1 grafik Chart.js, dan ringkasan progres | Memantau statistik, membaca grafik, dan masuk ke daftar atau kelola |
| `/explore` | Pencarian nama, filter kategori/status, daftar kartu kebiasaan, dan panel inspirasi API | Mencari/memfilter kebiasaan, menandai target mingguan, atau membuka detail |
| `/explore/:id` | Detail lengkap satu kebiasaan atau pesan jelas jika ID tidak ditemukan | Meninjau detail kebiasaan atau kembali ke daftar |
| `/manage` | Form tambah/edit kebiasaan dengan validasi serta daftar kelola item | Menambah, mengedit, menghapus (dengan konfirmasi), atau mengubah status/target |
| `/about` | Tujuan aplikasi, informasi pembuat yang aman dibagikan, dan ringkasan stack | Memahami tujuan aplikasi dan info pembuat |
| `*` | Pesan rute tidak ditemukan dan tautan kembali ke halaman utama | Kembali ke `/` |

Alur utama: Buka Dashboard (`/`), lihat tujuan & statistik -> buka `/explore` untuk cari/filter -> klik item ke `/explore/:id` -> buka `/manage` untuk tambah/edit/hapus -> refresh browser dan pastikan data tetap tersimpan.

## Sketsa tampilan
- Desktop: Navbar horizontal di atas dengan penanda rute aktif; konten utama terpusat; 3 kartu statistik sejajar di atas grafik pada `/`; grid kartu responsif pada `/explore` dan `/manage`.
- Mobile: Menu navigasi ringkas dan responsif; kartu statistik dan kartu kebiasaan tersusun vertikal; form input dan tombol aksi berukuran nyaman disentuh pada layar sempit.
- Gaya: Referensi **Google Material Design 3** dan **Atlassian Design System** dengan Tailwind CSS — warna aksen utama yang jelas untuk tombol utama & badge **Target Mingguan**, kartu bersih dengan jarak antar-elemen yang lega, dan tipografi mudah dibaca.
- Kondisi UI: Pesan kosong saat daftar/hasil filter kosong, pesan validasi jelas saat input kosong/tidak valid, status `loading` dan pesan `error` saat request API gagal (tanpa memblokir CRUD lokal), serta pesan jelas untuk ID atau rute tidak valid.

## Model data
- Nama entitas utama: `habit`
- Field dan tipe data:
  - `id`: `string` (ID unik stabil, contoh `"habit-1"`)
  - `name`: `string` (nama kebiasaan, wajib diisi)
  - `category`: `string` (contoh `"Kesehatan"`, `"Belajar"`, `"Produktivitas"`, `"Kebugaran"`)
  - `weeklyTarget`: `number` (target hari per minggu, angka `1` sampai `7`)
  - `status`: `string` (`"Aktif"` atau `"Selesai"`)
  - `weeklyGoal`: `boolean` (fitur unik: penanda target mingguan prioritas)
- Contoh satu item:
  `{ "id": "habit-1", "name": "Baca 15 Halaman Buku", "category": "Belajar", "weeklyTarget": 5, "status": "Aktif", "weeklyGoal": true }`
- Sumber data awal: 6 item kebiasaan fiktif di `src/data/initialHabits.js`.
- Key localStorage: `habit_tracker_habits_v1`
- API baca-saja dan lokasi tampilannya: JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos?_limit=4`), ditampilkan di panel terpisah pada halaman `/explore` (mengambil `id`, `title`, dan `completed`).

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| `Navbar` | Navigasi antar-halaman dengan penanda rute aktif | (menggunakan `NavLink` dari React Router DOM) |
| `StatCard` | Menampilkan satu kartu angka ringkasan dan label tujuan | `title`, `value`, `helperText` |
| `HabitCard` | Menampilkan ringkasan satu kebiasaan, badge status, dan tombol target mingguan | `habit`, `onToggleGoal`, `onDelete` (opsional) |
| `HabitForm` | Form terkontrol (`value`, `onChange`) untuk tambah & edit dengan validasi | `initialHabit`, `onSubmitHabit`, `onCancelEdit` |
| `SearchBar` | Input pencarian kata kunci dan kontrol filter kategori/status | `searchQuery`, `onSearchChange`, `selectedCategory`, `onCategoryChange`, `selectedStatus`, `onStatusChange` |

- Pemilik state daftar: Komponen induk `App.jsx`.
- Setelah form disimpan: `HabitForm` memvalidasi input lalu memanggil callback dari `App.jsx` (`onAddHabit` atau `onUpdateHabit`), yang memperbarui array state secara immutable dan menyimpannya ke `localStorage`.
- Hook yang dipakai: `useLocalStorage` (di `src/hooks/useLocalStorage.js`) serta `useState` dan `useEffect`.
- Angka ringkasan dan grafik dihitung dari: Array state `habits` di `App.jsx` (3 kartu statistik: Total Kebiasaan, Kebiasaan Selesai, dan Target Mingguan; grafik Chart.js menampilkan jumlah kebiasaan per kategori).

## Kriteria selesai
- [ ] Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
- [ ] Perubahan tetap ada setelah refresh.
- [ ] Search, filter, detail, statistik, dan fitur unik berfungsi.
- [ ] Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
- [ ] Tampilan ponsel dan desktop sudah diuji.