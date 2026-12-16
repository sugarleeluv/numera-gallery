# Product Requirements Document (PRD): NUMERA App Gallery

## 1. Ringkasan Produk

* **Nama Produk:** NUMERA App Gallery
* **Pengembang / Initiator:** Eka Aprilia Saputri
* **Deskripsi Singkat:** Platform web kurasi terpusat sebagai wadah *showcase*, dokumentasi, dan publikasi karya/inovasi *mini-app* mahasiswa berbasis **ekosistem teknologi Google** yang dapat langsung diakses dan dicoba oleh komunitas kampus.
* **Konsep Utama:** Etalase digital tanpa registrasi, tanpa formulir *submit* publik, dan anonim (tanpa mencantumkan nama pembuat). Pengunjung cukup melihat nama aplikasi, membaca deskripsi/dokumentasi singkat, lalu mengklik tautan untuk langsung menjalankan *mini-app* yang ditenagai oleh layanan Google.

---

## 2. Target Pengguna

1. **Pengunjung Komunitas Kampus (Explorer):** Mahasiswa, dosen, dan civitas akademika yang ingin mengeksplorasi *mini-app*, mempelajari logika/dokumentasi di baliknya, dan langsung mencoba aplikasi aktif.
2. **Kurator / Pengelola (Eka Aprilia Saputri):** Pengelola tunggal yang mengurasi, mendokumentasikan, dan memperbarui daftar *mini-app* beserta tautan aktifnya.

---

## 3. Ruang Lingkup Fitur (MVP)

| Kategori | Fitur | Deskripsi Fungsional | Prioritas |
| :--- | :--- | :--- | :--- |
| **Katalog Utama** | **App Gallery Grid** | Kartu *mini-app* minimalis yang langsung menampilkan **Nama Aplikasi**, **Kategori**, **Badge Platform Google** (misal: *Gemini Canvas*, *Firebase*, *Google AI Studio*, *Cloud Run*), **Deskripsi Singkat**, dan tombol akses aplikasi. Tanpa nama kreator. | P0 (Wajib) |
| **Navigasi** | **Pencarian & Filter** | Pencarian berdasarkan nama/kata kunci aplikasi serta filter berdasarkan kategori domain (misal: Akuntansi, Keuangan, Perpajakan, Bisnis, Produktivitas) atau layanan Google yang digunakan. | P0 (Wajib) |
| **Showcase & Dokumentasi** | **Halaman / Modal Detail Aplikasi** | Menampilkan **Nama Aplikasi**, **Deskripsi Lengkap**, studi kasus/*use case*, panduan cara penggunaan (*dokumentasi*), informasi *Google Tech Stack* yang dipakai, dan tombol **"Buka Aplikasi"**. | P0 (Wajib) |
| **Integrasi Eksternal** | **Direct Launch Link (Google Ecosystem)** | Mendukung beragam tautan aktif berbasis Google, baik berupa tautan *share* **Gemini Canvas**, *live web app* yang di-hosting di **Firebase Hosting / Google Cloud Run**, maupun *web app* berbasis **Google AI Studio / Google Apps Script**. | P0 (Wajib) |
| **Manajemen Konten** | **Kurasi Terpusat** | Penambahan dan pembaruan daftar aplikasi dilakukan langsung oleh pengelola melalui sumber data terstruktur (JSON/database internal) tanpa formulir unggah mandiri dari publik. | P0 (Wajib) |

---

## 4. Batasan Ruang Lingkup (Out of Scope)

* **Tanpa Form Submit Publik:** Tidak ada halaman unggah karya mandiri bagi pengunjung untuk menjaga kualitas kurasi dan mencegah *spam*.
* **Tanpa Identitas Pembuat (Anonim):** Kartu dan halaman detail tidak menampilkan nama individu pembuat aplikasi; fokus penuh pada produk dan fungsinya.
* **Tanpa Sistem Akun Pengunjung:** Pengunjung tidak perlu *login* atau membuat akun untuk melihat dokumentasi maupun membuka tautan aplikasi.

---

## 5. Alur Pengguna (User Flow)

1. Pengunjung membuka **NUMERA App Gallery**.
2. Pengunjung menelusuri daftar kartu yang menampilkan **Nama Aplikasi**, **Deskripsi**, dan label **Powered by Google** (seperti *Gemini Canvas* atau *Firebase*).
3. Pengunjung menggunakan fitur pencarian atau filter kategori jika ingin mencari *mini-app* spesifik.
4. Pengunjung mengklik kartu untuk membaca **dokumentasi lengkap** (tujuan, logika perhitungan/fitur utama, dan panduan penggunaan).
5. Pengunjung mengklik tombol **"Buka Aplikasi"** $\rightarrow$ Diarahkan ke tab baru menuju aplikasi aktif (di Gemini Canvas maupun URL *hosting* Google terkait).

---

## 6. Arsitektur & Tech Stack Platform

Untuk memastikan platform web **NUMERA App Gallery** ringan, cepat diakses, mudah dikelola oleh pengembang tunggal, serta selaras dengan ekosistem Google, berikut adalah spesifikasi *tech stack* yang digunakan:

| Komponen | Teknologi / Layanan | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Frontend Framework** | **React.js (Vite)** atau **Next.js (Static Export)** | Cepat, modular, dan mudah dibangun menjadi antarmuka galeri kartu yang responsif. |
| **Styling & UI** | **Tailwind CSS** + **Lucide Icons** | Mempercepat pembuatan desain minimalis, bersih, dan konsisten di tampilan desktop maupun *mobile*. |
| **Penyimpanan Data (CMS Ringan)** | **File JSON Statis (`apps.json`)** atau **Cloud Firestore** | Karena tanpa form submit publik, daftar *mini-app* cukup dikelola melalui file terstruktur (JSON/Markdown) atau Firestore jika ingin pembaruan *real-time* tanpa *re-deploy*. |
| **Hosting & Deployment** | **Firebase Hosting** | Mendukung penuh ekosistem Google, memiliki CDN global yang sangat cepat, SSL gratis otomatis, dan integrasi mudah dengan GitHub untuk *auto-deploy*. |
| **Ekosistem Mini-App (Target Link)** | **Gemini Canvas**, **Google AI Studio**, **Firebase Hosting**, **Google Cloud Run**, **Google Apps Script** | Platform tujuan tempat masing-masing *mini-app* mahasiswa dijalankan dan di-hosting. |

---

## 7. Kebutuhan Non-Fungsional & Teknis

* **Fleksibilitas URL & Platform:** Skema data tautan mendukung berbagai format domain resmi ekosistem Google (`gemini.google.com`, `*.web.app`, `*.firebaseapp.com`, `*.run.app`, `script.google.com`, atau *custom domain* yang terhubung ke infrastruktur Google).
* **Antarmuka Bersih & Responsif:** Desain *grid* adaptif untuk layar ponsel maupun laptop dengan fokus pada tipografi yang jelas untuk nama aplikasi dan deskripsi.
* **Keandalan Tautan:** Tautan aplikasi yang dipublikasikan dipastikan aktif dan dapat diakses secara publik tanpa pembatasan izin (*permission denied*).

---

## 8. Metrik Keberhasilan (Success Metrics)

* **Outbound App Launches:** Jumlah klik pada tombol *"Buka Aplikasi"* menuju *mini-app* berbasis Google.
* **Kelengkapan Dokumentasi:** Seluruh *mini-app* yang terdaftar memiliki deskripsi fungsional yang jelas, label platform Google yang sesuai, dan tautan yang berfungsi baik.
a