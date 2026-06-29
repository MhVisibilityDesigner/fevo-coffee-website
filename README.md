# Fevo Coffee - Premium Digital Website & Admin Panel

Website modern, premium, dan interaktif untuk kedai kopi **Fevo Coffee** yang berlokasi di Tanjung Priok, Jakarta Utara. Didesain secara profesional dengan prinsip *Mobile-First Design*, performa loading super cepat, animasi modern, dan integrasi WhatsApp Checkout yang siap pakai untuk bisnis nyata.

---

## ☕ Fitur Utama
1. **Hero Banner Fullscreen**: Dilengkapi dengan visualisasi sinematik, micro-interaction, rating metric (4.4/5), dan ajakan aksi (CTA).
2. **Tentang Kami**: Mengisahkan filosofi, visi, misi, dan pilar keunggulan Fevo Coffee.
3. **Menu Digital Dinamis**: Dilengkapi pencarian real-time, tab filter kategori, harga diskon (Promo), skeleton loading, dan integrasi formulir checkout pemesanan WhatsApp (Dine In, Take Away, Delivery).
4. **Galeri Grid Interaktif**: Grid foto modern dengan Lightbox zoom bawaan yang halus untuk menelusuri suasana cafe.
5. **Ulasan Pelanggan**: Metrik bintang interaktif, daftar ulasan, serta form menulis ulasan baru yang langsung tersimpan secara presisten.
6. **Lokasi & Google Maps**: Integrasi Maps dinamis dengan tombol rute navigasi instan dan direct-call telepon.
7. **Keamanan Admin Panel**: Panel moderasi untuk mengelola Menu (CRUD), Galeri, Promo Voucher, dan Testimoni dengan proteksi Session login dan enkripsi CSRF Token.
8. **Dark Mode & Light Mode**: Transisi warna halus di seluruh komponen yang memanjakan mata pengguna baik siang maupun malam.
9. **SEO & Metadata Lengkap**: Dilengkapi dengan file `sitemap.xml`, `robots.txt`, dan meta-tag teroptimasi.

---

## 📂 Struktur Folder Proyek
```text
/
├── .env.example            # Kerangka konfigurasi environment variables
├── .gitignore              # Ignored files untuk Git tracking
├── index.html              # Entrypoint HTML utama teroptimasi SEO
├── metadata.json           # Metadata aplikasi AI Studio
├── package.json            # Daftar dependensi & script bundler React
├── tsconfig.json           # Konfigurasi TypeScript
├── vite.config.ts          # Bundler konfigurasi Vite dengan Tailwind CSS v4
│
├── public/                 # Aset statis terdistribusi
│   ├── robots.txt          # Aturan crawler Google & SEO
│   └── sitemap.xml         # Peta situs pencarian XML
│
├── src/                    # Kode Sumber Aplikasi React (Vite)
│   ├── App.tsx             # Komponen Utama / Layout Wrapper
│   ├── main.tsx            # Entrypoint TypeScript
│   ├── index.css           # Global stylesheet & konfigurasi tema Tailwind v4
│   ├── types.ts            # Pendeklarasian tipe data bersama (Shared Types)
│   ├── data.ts             # Data statis awal menu, promo, ulasan, & galeri
│   ├── utils.ts            # Helper function (Formatter IDR, LocalStorage Sync)
│   └── components/         # Komponen Modular UI/UX
│       ├── Navbar.tsx      # Sticky Header & Theme Changer
│       ├── Hero.tsx        # Banner Fullscreen & CTAs
│       ├── AboutUs.tsx     # Cerita Cafe, Visi, & Misi
│       ├── PromoBanner.tsx # Voucher diskon & fungsi salin kode instan
│       ├── DigitalMenu.tsx # Katalog menu & formulir WhatsApp Checkout
│       ├── Reviews.tsx     # Rating bintang & formulir review pelanggan
│       ├── Gallery.tsx     # Grid foto & lightbox gallery slider
│       ├── FAQSection.tsx  # Accordion tanya-jawab
│       └── Footer.tsx      # Alamat koordinat, kontak, & jam operasional
│
└── flask-backend/          # Opsi Backend Alternatif (Flask + SQLite)
    └── app.py              # Script Flask API dengan proteksi login & SQLite CRUD
```

---

## 🚀 Panduan Menjalankan di Localhost (Development)

### Persyaratan:
* Node.js versi 18 ke atas
* NPM atau Yarn

### Langkah-langkah:
1. Ekstrak file zip atau clone repositori ini.
2. Buka terminal di folder root aplikasi dan jalankan perintah:
   ```bash
   npm install
   ```
3. Setelah selesai, jalankan development server:
   ```bash
   npm run dev
   ```
4. Buka peramban (browser) di alamat `http://localhost:3000` (atau port yang tertera di terminal).

---

## ☁️ Panduan Deploy di VPS Linux (Ubuntu / Debian)

Untuk mendeploy website ini di VPS Linux, Anda dapat menggunakan salah satu dari 2 metode di bawah:

### METODE A: Deploy sebagai Website Statis React (Sangat Direkomendasikan - Paling Cepat)
Karena seluruh logika admin (CRUD), keranjang, ulasan, dan mode tampilan Fevo Coffee didukung penuh oleh sinkronisasi `localStorage` klien, Anda cukup menyajikan build statis menggunakan web server performa tinggi seperti **Nginx**.

1. **Build Aplikasi**:
   Jalankan perintah ini di local/VPS untuk menghasilkan folder terdistribusi `dist/`:
   ```bash
   npm run build
   ```
2. **Kirim Folder ke VPS**:
   Gunakan rsync atau SFTP untuk mengupload folder `dist/` ke VPS Anda (misalnya ke `/var/www/fevocoffee`).
3. **Konfigurasi Nginx**:
   Pasang Nginx di VPS:
   ```bash
   sudo apt update
   sudo apt install nginx -y
   ```
   Buat file konfigurasi baru di `/etc/nginx/sites-available/fevocoffee`:
   ```nginx
   server {
       listen 80;
       server_name domainkamu.com www.domainkamu.com;

       root /var/www/fevocoffee;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Cache control untuk optimasi load
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|otf)$ {
           expires 30d;
           add_header Cache-Control "public, no-transform";
       }
   }
   ```
4. **Aktifkan Konfigurasi**:
   ```bash
   sudo ln -s /etc/nginx/sites-available/fevocoffee /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```
5. **Pasang SSL Gratis (Let's Encrypt)**:
   ```bash
   sudo apt install certbot python3-certbot-nginx -y
   ```
   ```bash
   sudo certbot --nginx -d domainkamu.com -d www.domainkamu.com
   ```

---

### METODE B: Menjalankan Backend Python Flask + SQLite
Jika Anda ingin menyajikan data menu secara dinamis menggunakan database terpusat SQLite dengan script Flask yang kami sediakan:

1. **Instal Python & Pip**:
   ```bash
   sudo apt update
   sudo apt install python3 python3-pip python3-venv -y
   ```
2. **Masuk ke direktori backend dan buat virtual environment**:
   ```bash
   cd flask-backend
   python3 -m venv venv
   source venv/bin/activate
   ```
3. **Instal Dependensi**:
   ```bash
   pip install flask werkzeug gunicorn
   ```
4. **Jalankan dengan Gunicorn (Process Manager)**:
   ```bash
   gunicorn --bind 0.0.0.0:5000 app:app --daemon
   ```
5. Konfigurasikan proxy pass Nginx ke port `5000` agar website Flask Anda dapat diakses secara publik pada port 80/443.

---

## 📱 Panduan Jalankan di Termux (Android)

Anda dapat mengoperasikan dan menguji coba website premium ini langsung di HP Android Anda menggunakan **Termux**:

1. **Instal & Persiapkan Termux**:
   Unduh Termux (disarankan versi dari F-Droid). Jalankan perintah pembaruan package:
   ```bash
   pkg update && pkg upgrade -y
   ```
2. **Instal Dependensi Sistem**:
   ```bash
   pkg install nodejs git python -y
   ```
3. **Navigasi ke Folder Proyek**:
   Akses direktori proyek Fevo Coffee Anda:
   ```bash
   cd /sdcard/Path/Ke/Folder/FevoCoffee
   ```
   *(Pastikan memberikan izin akses penyimpanan Termux sebelumnya menggunakan perintah `termux-setup-storage`)*
4. **Jalankan Aplikasi Web**:
   * **Menggunakan Node.js (Vite)**:
     ```bash
     npm install
     npm run dev -- --host
     ```
     Buka browser Android di alamat `http://localhost:3000` atau alamat IP lokal yang tampil.
   * **Menggunakan Flask (Python)**:
     ```bash
     cd flask-backend
     pip install flask werkzeug
     python app.py
     ```
     Buka browser Android di alamat `http://localhost:5000`.
