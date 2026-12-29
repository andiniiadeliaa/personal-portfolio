ANDINI ADELIA PUTRI - PICNIC PORTFOLIO (SOFT PINK GLASS)
=======================================================

CARA MENJALANKAN DI WINDOWS

1. Extract seluruh folder dari ZIP (klik kanan > Extract All).
2. Buka VS Code > File > Open Folder, lalu pilih Andini-Portfolio-Final.
3. Buka index.html langsung di browser, atau gunakan Live Server di VS Code.
   Alternatif tanpa extension: buka terminal di folder tersebut, lalu ketik:
       python -m http.server 8000
   Setelah itu buka http://localhost:8000 di browser.
   Ctrl+C untuk menghentikan server.

Tidak perlu Flask, npm, database online, API key, atau koneksi internet
untuk tampilan dan interaksi utama.

STRUKTUR FILE
- index.html : struktur halaman dan elemen.
- style.css : desain rumput, soft pink glass, folder, karpet dan layout.
- data.js : teks About, Experience, Projects, dan Certificates.
- script.js : interaksi tab, album, pop-up, dan pemilihan foto.
- assets/grass.png : rumput background.
- assets/blanket.png : karpet pink.
- assets/camera.png : kamera digital.
- assets/glass-title.png : tulisan balon soft pink transparan.
- assets/star.png : dekorasi bintang soft pink transparan.

MENGISI FOTO
Untuk mencoba di browser pribadi, klik frame foto > Choose photo.
Foto ini tersimpan lokal dalam browser (IndexedDB) jika browser mendukungnya.
Bila ingin foto ikut terbawa ketika website di-hosting, simpan foto JPG
dengan nama berikut di folder assets/:
  profile.jpg
  about-1.jpg, about-2.jpg, about-3.jpg
  experience-1.jpg, experience-2.jpg, experience-3.jpg
  project-1.jpg, project-2.jpg, project-3.jpg
  certificate-1.jpg sampai certificate-6.jpg
Gunakan foto sendiri yang sudah siap dibagikan. Jangan menaruh data pribadi
seperti NIK atau nomor telepon di gambar yang akan dipublikasikan.

MENGUBAH DATA
Edit data.js untuk mengganti teks dan keterangan foto. Ubah CSS untuk
mengatur tampilannya. Tulisan cover adalah PNG 3D, bukan font biasa.

Catatan: gambar cover dan dekorasi baru memiliki pantulan yang sudah
dirender di dalam gambar; ini bukan objek 3D dengan refleksi real-time.
