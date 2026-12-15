![Christmas Hub](github-social-preview.png)

# Christmas Hub — GPIA Blessings Yogyakarta

Aplikasi kontrol uang panitia untuk rangkaian **Perayaan Natal (18 Des)**, **Ibadah Malam Natal (24 Des)**, dan **Ibadah Tutup Tahun (31 Des) 2026**.
Tidak perlu sign-in: cukup ketik nama, lalu masuk. Bisa dipakai di HP maupun laptop, dan bisa dipasang di HP seperti aplikasi biasa.

## Isi aplikasi

| Menu | Isinya |
| --- | --- |
| **Beranda** | Uang di kas sekarang, jumlah yang perlu dibayar bendahara, pemasukan, pengeluaran, sisa anggaran, dan transaksi terakhir |
| **Transaksi** | Semua uang masuk dan keluar beserta bukti bayarnya. Ada filter Pengajuan dan Tanpa bukti |
| **Bendahara** 🔒 | Hanya terbuka dengan **PIN bendahara**. Isinya pengajuan yang menunggu ACC, uang yang perlu dibayar per orang (lengkap dengan rekeningnya), nota yang belum diunggah, dan riwayat pembayaran |
| **Anggaran** | Anggaran **per divisi**: anggaran, terpakai, sisa, dan yang masih dalam pengajuan. Tekan divisi untuk melihat rinciannya |
| **Acara** | Rundown dan susunan panitia |

### Tiga cara uang keluar

Semuanya dicatat lewat tombol **Catat uang**: satu pertanyaan per layar, dengan tombol besar.

1. **Uang kas panitia.** Bendahara sudah membayar langsung.
2. **Uang saya sendiri, nanti diganti.** Contohnya bayar studio latihan dulu pakai uang pribadi.
   - Catat pengeluarannya dan foto notanya.
   - Pengeluaran itu muncul di menu Bendahara.
   - Bendahara transfer atau membayar tunai saat Minggu, lalu menekan **Tandai sudah dibayar**.
3. **Ajukan dana dulu.** Belum belanja, minta uangnya dulu.
   - Bendahara menekan **Setujui** atau **Tolak**.
   - Kalau disetujui, uang ditransfer atau diberikan saat ketemu, lalu bendahara menekan **Tandai sudah dibayar**.
   - Setelah belanja, unggah notanya ke transaksi itu.

Cara menghitung saldo kas:
- **Uang di kas** hanya berkurang kalau uangnya benar-benar sudah keluar dari kas.
- Uang pribadi yang belum diganti dan pengajuan yang belum cair ditampilkan terpisah sebagai **Perlu dibayar bendahara**.

---

## Cara membuat aplikasinya, dari nol (±20 menit)

### Langkah 1 — Google Sheet dan Apps Script

1. Buka **sheets.new** untuk membuat Google Sheet baru. Beri nama **Christmas Hub 2026**.
2. Klik menu **Extensions → Apps Script**.
3. Hapus semua tulisan yang ada di editor, lalu tempel seluruh isi **Code.gs**. Tekan ikon **Save** (disket).
4. Di bagian atas editor, pilih fungsi **setup**, lalu tekan **Run**.
   - Saat muncul permintaan izin: **Review permissions** → pilih akunmu.
   - Kalau muncul "Google hasn't verified this app": klik **Advanced → Go to ... (unsafe)**, lalu **Allow**. Ini aman karena script-nya milikmu sendiri.
5. Buka lagi Google Sheet-nya. Sekarang ada tab **Acara, Rundown, Panitia, Anggaran, Transaksi, Pengaturan**, yang sudah terisi data awal:
   - rundown 18 Desember dan susunan panitia
   - laporan keuangan per 10 Desember (saldo awal Rp2.830.000)
   - anggaran dan biaya latihan tim musik

### Langkah 1b — Catat PIN bendahara

Di tab **Pengaturan**, ada baris **PIN Bendahara** berisi 6 angka acak.
- PIN ini bisa diganti dengan angka lain yang kamu mau.
- Berikan PIN hanya kepada bendahara dan Bapak/Ibu Gembala.
- PIN tidak pernah tampil di aplikasi. Hanya kamu yang bisa melihatnya di Google Sheet.

Cara membuka menu Bendahara: tekan **nama kamu** di kanan atas aplikasi, isi PIN, lalu tekan **Buka menu Bendahara**. Cukup sekali di setiap HP.

Hanya pemegang PIN yang bisa:
- menyetujui atau menolak pengajuan
- menandai uang sudah dibayar
- mengubah status pembayaran dan saldo awal
- menghapus transaksi yang sudah disetujui atau dibayar

Panitia lain tetap bisa mencatat uang, mengajukan dana, mengunggah nota, dan melihat semua angka.

Kalau PIN bocor, ganti saja angkanya di Google Sheet. Semua HP yang memakai PIN lama otomatis terkunci lagi.

### Langkah 2 — Jadikan Web App

1. Di editor Apps Script, klik **Deploy → New deployment**.
2. Klik ikon roda gigi, lalu pilih **Web app**.
3. Isi pengaturannya:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Klik **Deploy**, lalu **salin URL** yang berakhiran `/exec`.

### Langkah 3 — Tempel URL di index.html

1. Buka **index.html** dengan Notepad.
2. Tekan **Ctrl+F**, lalu cari `PASTE_URL_WEB_APP_DI_SINI`.
3. Ganti tulisan itu dengan URL dari Langkah 2. Tanda kutipnya jangan dihapus.
4. Simpan.

### Langkah 4 — Upload ke GitHub

1. Buka **github.com** → **New repository**. Beri nama `christmas-hub`, pilih **Public**, lalu **Create repository**.
2. Klik **uploading an existing file**, lalu seret semua file ini:
   - `index.html`, `manifest.webmanifest`, `sw.js`
   - `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon-32.png`
   - `logo-gpia.png`, `github-social-preview.png`, `README.md`

   Lalu klik **Commit changes**. File `Code.gs` tidak perlu di-upload, karena sudah ada di Apps Script.
3. Buka **Settings → Pages**. Di Branch, pilih **main** dan **/(root)**, lalu klik **Save**.
4. Tunggu 1–2 menit. Linknya akan muncul: `https://username-kamu.github.io/christmas-hub/`
5. Supaya link terlihat bagus saat dibagikan, buka **Settings → General → Social preview → Edit**, lalu upload `github-social-preview.png`.

### Langkah 5 — Bagikan ke panitia

- Saat link pertama kali dibuka, aplikasi langsung meminta untuk **dipasang**:
  - **Android (Chrome):** tinggal tekan **Pasang aplikasi**.
  - **iPhone (Safari):** muncul langkah-langkahnya, yaitu tekan **Bagikan → Tambah ke Layar Utama**.
  - Kalau link dibuka dari WhatsApp, buka dulu di Chrome atau Safari.
- Setelah terpasang, ikonnya adalah **logo GPIA** dengan nama **Christmas Hub**.

---

## Catatan

- **Mengubah Code.gs:** perubahan baru berlaku setelah **Deploy → Manage deployments → pensil → New version → Deploy**. URL-nya tetap sama.
- **Mengubah index.html:** upload ulang ke GitHub. HP yang sudah memasang aplikasinya akan mendapat versi baru setelah dibuka 1–2 kali.
- **Keamanan:** tanpa sign-in, siapa pun yang tahu link-nya bisa melihat dan mencatat transaksi. Bagikan link hanya ke panitia. Urusan pembayaran tetap terkunci dengan PIN bendahara.
- **Data terhapus:** bisa dikembalikan lewat Google Sheet, **File → Version history**.
- **Bukti bayar dan bukti transfer** tersimpan di Google Drive, di folder **Bukti Bayar Christmas Hub 2026**.
- **Nomor rekening** yang diisi panitia tersimpan di Google Sheet. Hanya yang punya link yang bisa melihatnya.
