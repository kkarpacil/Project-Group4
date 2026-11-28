# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# CHEEGIE – Cek Gizi Produk

**Nama Produk:** Cheegie  
**Jenis Produk:** Web Application  
**Tema:** Cek Gizi Produk: Membaca Gula, Garam, dan Lemak per Porsi  
**Versi Dokumen:** 1.0  
**Status:** Draft

---

## 1. Executive Summary

Cheegie merupakan aplikasi berbasis web yang dirancang untuk membantu pengguna memahami informasi nilai gizi pada produk makanan dan minuman kemasan. Aplikasi ini berfokus pada informasi Gula, Garam (Natrium), dan Lemak (GGL) yang terdapat pada label kemasan.

Melalui integrasi dengan Open Food Facts API, pengguna dapat mencari informasi produk menggunakan barcode. Cheegie akan menampilkan informasi nutrisi yang tersedia, membantu menghitung kandungan gizi berdasarkan jumlah porsi yang dikonsumsi, serta menyediakan fitur pencatatan produk.

Aplikasi ini bertujuan meningkatkan literasi gizi masyarakat agar lebih mudah memahami informasi pada label makanan dan minuman sebelum mengonsumsinya.

## 2. Background and Problem Statement

Informasi nilai gizi pada kemasan makanan dan minuman sering kali belum dipahami dengan baik oleh konsumen. Sebagian pengguna hanya melihat nama produk atau jumlah kalorinya tanpa memperhatikan kandungan gula, garam, dan lemak.

Selain itu, informasi nutrisi pada label kemasan dapat menggunakan satuan dan dasar perhitungan yang berbeda, seperti per 100 gram, per 100 mililiter, atau per sajian. Perbedaan tersebut dapat menyulitkan pengguna ketika ingin mengetahui jumlah nutrisi yang sebenarnya dikonsumsi.

Oleh karena itu, diperlukan sebuah aplikasi yang dapat membantu pengguna mencari informasi produk, memahami kandungan GGL, dan menghitung kandungan nutrisi berdasarkan jumlah porsi yang dimasukkan.

Cheegie hadir sebagai solusi edukasi digital untuk membantu meningkatkan pemahaman konsumen terhadap informasi nilai gizi produk makanan dan minuman kemasan.

## 3. Product Goals and Non-Goals

### 3.1 Product Goals

Tujuan utama pengembangan Cheegie adalah:

1. Membantu pengguna mencari informasi nutrisi produk makanan dan minuman kemasan melalui barcode.
2. Menampilkan kandungan gula, natrium, dan lemak berdasarkan data yang tersedia.
3. Membantu pengguna menghitung kandungan nutrisi berdasarkan jumlah porsi yang dikonsumsi.
4. Memberikan informasi edukatif mengenai batas konsumsi GGL berdasarkan referensi Kementerian Kesehatan.
5. Menyediakan fitur penyimpanan catatan produk agar pengguna dapat melihat kembali informasi yang telah dicatat.

### 3.2 Non-Goals

Cheegie tidak dirancang untuk:

1. Memberikan diagnosis atau penilaian kondisi kesehatan pengguna.
2. Menggantikan konsultasi dengan tenaga kesehatan atau ahli gizi.
3. Memberikan rekomendasi diet atau pengobatan secara personal.
4. Menjamin bahwa seluruh produk makanan dan minuman tersedia dalam database.
5. Menentukan apakah suatu produk aman atau berbahaya untuk dikonsumsi oleh setiap individu.

## 4. Target Users and Persona

### 4.1 Target Users

Target pengguna Cheegie adalah:

- Masyarakat yang ingin memahami informasi nilai gizi pada produk kemasan.
- Pelajar dan mahasiswa yang ingin mempelajari literasi gizi.
- Konsumen yang ingin mengetahui kandungan gula, natrium, dan lemak dalam produk.
- Pengguna yang ingin mencatat informasi nutrisi produk yang pernah diperiksa.

### 4.2 User Persona

**Nama:** Rabbani 
**Usia:** 37 tahun  
**Pekerjaan:** Mahasiswa  
**Kebutuhan:** Ingin mengetahui kandungan gula, garam, dan lemak dalam makanan serta minuman kemasan.

**Permasalahan:**
- Kesulitan memahami informasi pada tabel nilai gizi.
- Tidak mengetahui perbedaan kandungan nutrisi per 100 gram dan per sajian.
- Kesulitan menghitung jumlah nutrisi berdasarkan porsi yang dikonsumsi.

**Solusi yang Ditawarkan:** Cheegie menyediakan pencarian produk, informasi kandungan nutrisi, dan kalkulator porsi dalam satu aplikasi.

## 5. Product Positioning and Value Proposition

Cheegie merupakan aplikasi edukasi gizi yang membantu pengguna memahami informasi nutrisi pada produk makanan dan minuman kemasan secara lebih sederhana.

Nilai utama yang ditawarkan Cheegie adalah:

1. **Kemudahan pencarian:** Pengguna dapat mencari informasi produk menggunakan barcode.
2. **Informasi nutrisi:** Menampilkan kandungan gula, natrium, dan lemak berdasarkan data yang tersedia.
3. **Kalkulator porsi:** Membantu menghitung kandungan nutrisi berdasarkan jumlah konsumsi.
4. **Edukasi GGL:** Menyediakan referensi umum mengenai konsumsi gula, garam, dan lemak.
5. **Pencatatan produk:** Memungkinkan pengguna menyimpan dan mengelola catatan produk.

## 6. Functional Requirements

### FR-1: Product Search

Aplikasi harus menyediakan fitur pencarian produk menggunakan barcode.

Ketentuan:
- Pengguna dapat memasukkan nomor barcode produk.
- Sistem mengirim permintaan data ke Open Food Facts API.
- Sistem menampilkan informasi produk apabila data ditemukan.
- Sistem menampilkan pesan apabila produk tidak ditemukan atau terjadi kesalahan permintaan.

### FR-2: Nutrition Information

Aplikasi harus menampilkan informasi nilai gizi produk berdasarkan data yang tersedia.

Informasi yang ditampilkan meliputi:
- Nama produk.
- Merek produk apabila tersedia.
- Gambar produk apabila tersedia.
- Kandungan gula.
- Kandungan natrium.
- Kandungan lemak.
- Dasar perhitungan nutrisi, seperti per 100 gram, per 100 mililiter, atau per sajian.

Sistem tidak boleh menganggap data nutrisi yang tidak tersedia sebagai nilai nol.

### FR-3: Portion Calculator

Aplikasi harus menyediakan kalkulator untuk menghitung kandungan nutrisi berdasarkan jumlah porsi yang dimasukkan pengguna.

Apabila data tersedia per 100 gram, perhitungan dilakukan menggunakan rumus:

**Nutrisi per porsi = (Nilai nutrisi per 100 gram × Berat porsi) / 100**

Contoh:

Jika kandungan gula adalah 12 gram per 100 gram dan pengguna memasukkan porsi 50 gram, maka:

(12 × 50) / 100 = 6 gram gula.

Apabila data tersedia per 100 mililiter, perhitungan harus menggunakan jumlah mililiter. Sistem tidak boleh langsung menyamakan 1 mililiter dengan 1 gram.

### FR-4: Sodium and Salt Information

Aplikasi harus menampilkan kandungan natrium berdasarkan data produk.

Apabila diperlukan, sistem dapat memberikan estimasi kesetaraan garam menggunakan rumus:

**Estimasi garam (gram) = Natrium (gram) × 2,5**

Konversi satuan:
- 1 gram = 1.000 miligram.

Hasil perhitungan harus diberi label sebagai estimasi kesetaraan garam, bukan sebagai nilai garam aktual yang tercantum pada label produk.

### FR-5: GGL Educational Reference

Aplikasi harus menyediakan informasi edukatif mengenai referensi konsumsi GGL berdasarkan sumber Kementerian Kesehatan Republik Indonesia.

Referensi umum untuk orang dewasa yang digunakan:

| Komponen | Referensi per Hari |
|---|---:|
| Gula | 50 gram |
| Natrium | 2.000 miligram |
| Garam | 5 gram |
| Lemak | 67 gram |

Informasi tersebut merupakan referensi edukatif umum untuk orang dewasa, bukan target konsumsi personal atau diagnosis kesehatan.

### FR-6: Saved Product Notes

Aplikasi harus menyediakan fitur untuk menyimpan catatan produk.

Informasi yang dapat disimpan meliputi:
- Nama produk.
- Barcode.
- Informasi nutrisi.
- Jumlah porsi yang diperiksa.
- Catatan tambahan dari pengguna.

### FR-7: CRUD Management

Aplikasi harus menyediakan fungsi CRUD untuk mengelola catatan produk.

CRUD terdiri dari:

1. **Create:** Menambahkan catatan produk baru.
2. **Read:** Menampilkan daftar dan detail catatan produk.
3. **Update:** Mengubah informasi atau catatan produk.
4. **Delete:** Menghapus catatan produk.

## 7. High-Level System Architecture

Cheegie menggunakan arsitektur frontend dan backend yang saling terhubung.

### 7.1 Frontend

Frontend merupakan bagian aplikasi yang berinteraksi langsung dengan pengguna.

Teknologi yang digunakan:
- HTML.
- CSS.
- Tailwind CSS.
- JavaScript.

Tanggung jawab frontend:
- Menampilkan halaman dan komponen aplikasi.
- Menyediakan form pencarian barcode.
- Menampilkan informasi nutrisi.
- Menyediakan kalkulator porsi.
- Mengirim permintaan ke backend.
- Menampilkan hasil dan pesan kesalahan.

### 7.2 Backend

Backend bertanggung jawab mengelola proses aplikasi dan komunikasi dengan layanan eksternal.

Teknologi yang direncanakan:
- Node.js.
- Express.js.

Tanggung jawab backend:
- Menyediakan endpoint API.
- Menghubungkan aplikasi dengan Open Food Facts API.
- Mengelola data catatan produk.
- Melakukan validasi data.
- Menangani permintaan CRUD.

### 7.3 External API

Cheegie menggunakan Open Food Facts API untuk memperoleh informasi produk makanan dan minuman.

Endpoint pencarian produk berdasarkan barcode:

`GET /api/v3/product/{barcode}`

Dokumentasi API:

https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/

### 7.4 System Flow

Alur kerja aplikasi:

1. Pengguna membuka aplikasi Cheegie.
2. Pengguna memasukkan barcode produk.
3. Frontend mengirim permintaan pencarian ke backend.
4. Backend mengambil data produk dari Open Food Facts API.
5. Backend mengirimkan hasil pencarian ke frontend.
6. Frontend menampilkan informasi produk dan kandungan nutrisi.
7. Pengguna memasukkan jumlah porsi.
8. Sistem menghitung kandungan nutrisi berdasarkan porsi.
9. Pengguna dapat menyimpan hasil pemeriksaan sebagai catatan.
10. Pengguna dapat melihat, mengubah, atau menghapus catatan tersebut.

## 8. Data Requirements and Sources

### 8.1 Data Produk

Sumber data utama produk berasal dari Open Food Facts.

Data yang dibutuhkan:
- Barcode produk.
- Nama produk.
- Merek produk.
- Gambar produk.
- Kandungan gula.
- Kandungan natrium.
- Kandungan lemak.
- Informasi satuan dan dasar perhitungan nutrisi.

Ketersediaan data bergantung pada informasi yang telah dimasukkan ke dalam database Open Food Facts.

### 8.2 Data Edukasi GGL

Referensi edukasi GGL menggunakan informasi dari Kementerian Kesehatan Republik Indonesia.

Data ini digunakan sebagai bahan edukasi umum mengenai konsumsi gula, garam, dan lemak.

### 8.3 Data Catatan Pengguna

Data catatan produk digunakan untuk menyimpan hasil pemeriksaan dan informasi tambahan yang dimasukkan pengguna.

Struktur penyimpanan dapat disesuaikan dengan database yang dipilih oleh tim pengembang.

## 9. Non-Functional Requirements

### 9.1 Usability

Aplikasi harus memiliki tampilan yang sederhana, mudah dipahami, dan dapat digunakan oleh pengguna pemula.

### 9.2 Performance

Aplikasi harus mampu memproses permintaan pencarian dan menampilkan hasil dalam waktu yang wajar.

### 9.3 Reliability

Aplikasi harus mampu menangani kondisi seperti:
- Produk tidak ditemukan.
- Koneksi internet bermasalah.
- API tidak memberikan respons.
- Data nutrisi tidak lengkap.
- Kesalahan input pengguna.

### 9.4 Compatibility

Aplikasi dirancang agar dapat diakses melalui browser pada perangkat desktop maupun mobile.

### 9.5 Data Accuracy

Sistem harus mempertahankan satuan dan dasar perhitungan nutrisi sesuai dengan data sumber.

Sistem tidak boleh mengubah data yang tidak tersedia menjadi nilai nol atau menampilkan estimasi sebagai data aktual.

## 10. Success Metrics and Testing

### 10.1 Success Metrics

Keberhasilan pengembangan Cheegie diukur berdasarkan:

1. Fitur pencarian barcode dapat berjalan.
2. Informasi nutrisi dapat ditampilkan sesuai data yang tersedia.
3. Kalkulator porsi dapat menghasilkan perhitungan yang benar.
4. Fitur CRUD dapat digunakan.
5. Aplikasi dapat menampilkan pesan kesalahan ketika terjadi masalah.
6. Pengguna dapat memahami informasi GGL yang disediakan.

### 10.2 Testing Scenarios

| No. | Skenario Pengujian | Hasil yang Diharapkan |
|---|---|---|
| 1 | Memasukkan barcode valid | Informasi produk ditampilkan |
| 2 | Memasukkan barcode tidak ditemukan | Pesan produk tidak ditemukan |
| 3 | Memasukkan jumlah porsi | Nutrisi dihitung sesuai porsi |
| 4 | Data nutrisi tidak tersedia | Sistem menampilkan informasi bahwa data tidak tersedia |
| 5 | Menyimpan catatan produk | Catatan berhasil disimpan |
| 6 | Melihat catatan produk | Data catatan ditampilkan |
| 7 | Mengubah catatan produk | Data berhasil diperbarui |
| 8 | Menghapus catatan produk | Data berhasil dihapus |

## 11. MVP and Development Roadmap

Pengembangan Cheegie dilakukan secara bertahap agar fitur utama dapat diselesaikan terlebih dahulu.

### Phase 1: Basic Interface

- Membuat struktur halaman aplikasi.
- Membuat navigasi.
- Membuat halaman pencarian produk.
- Membuat tampilan informasi nutrisi.

### Phase 2: API Integration

- Menghubungkan aplikasi dengan Open Food Facts API.
- Membuat fitur pencarian barcode.
- Menampilkan data produk.
- Menangani kondisi data tidak ditemukan.

### Phase 3: Nutrition Calculator

- Membuat kalkulator porsi.
- Menghitung kandungan GGL.
- Menampilkan referensi edukasi GGL.

### Phase 4: Backend and CRUD

- Membuat backend menggunakan Node.js dan Express.
- Membuat endpoint CRUD.
- Menghubungkan frontend dan backend.
- Menentukan dan mengintegrasikan media penyimpanan data.

### Phase 5: Testing and Deployment

- Melakukan pengujian fitur.
- Memperbaiki kesalahan aplikasi.
- Melakukan deployment aplikasi.
- Menyusun dokumentasi penggunaan.

## 12. Risks and Mitigation

| Risiko | Mitigasi |
|---|---|
| Produk tidak ditemukan di API | Menampilkan pesan bahwa data tidak tersedia |
| Data nutrisi tidak lengkap | Menampilkan hanya informasi yang tersedia |
| API mengalami gangguan | Menampilkan pesan kesalahan dan menyediakan opsi mencoba kembali |
| Kesalahan perhitungan porsi | Melakukan validasi input dan pengujian rumus |
| Perbedaan satuan nutrisi | Memastikan satuan dan basis data ditampilkan dengan jelas |
| Data catatan tidak tersimpan | Melakukan validasi dan pengecekan proses penyimpanan |

## 13. Assumptions and Dependencies

Pengembangan Cheegie memiliki beberapa asumsi dan ketergantungan:

1. Pengguna memiliki akses internet untuk menggunakan fitur pencarian produk.
2. Open Food Facts API dapat diakses selama proses pengembangan dan penggunaan aplikasi.
3. Ketersediaan informasi produk bergantung pada database Open Food Facts.
4. Pengembangan backend menggunakan Node.js dan Express.
5. Media penyimpanan data catatan akan ditentukan oleh tim pengembang.
6. Deployment aplikasi menyesuaikan konfigurasi dan kebutuhan proyek.

## 14. Team Role Responsibilities

Pengembangan Cheegie dibagi menjadi tiga bagian utama.

### 14.1 Frontend UI

Tanggung jawab:
- Membuat desain dan struktur tampilan aplikasi.
- Membuat halaman utama dan navigasi.
- Membuat komponen form dan kartu informasi.
- Mengatur tampilan responsif.
- Menggunakan HTML, CSS, dan Tailwind CSS.

### 14.2 Frontend Logic

Tanggung jawab:
- Mengembangkan interaksi menggunakan JavaScript.
- Mengelola input pengguna.
- Menghubungkan frontend dengan backend menggunakan Fetch API.
- Menampilkan hasil pencarian produk.
- Mengembangkan kalkulator porsi.
- Mengelola interaksi fitur CRUD pada tampilan.
- Menangani loading, error, dan hasil permintaan API.

### 14.3 Backend CRUD

Tanggung jawab:
- Membuat server menggunakan Node.js dan Express.
- Membuat endpoint API.
- Mengintegrasikan Open Food Facts API.
- Mengelola penyimpanan catatan produk.
- Mengembangkan fungsi Create, Read, Update, dan Delete.
- Melakukan validasi dan pengelolaan data.

## 15. References

1. Kementerian Kesehatan Republik Indonesia. "Penting! Ini yang Perlu Anda Ketahui Mengenai Konsumsi Gula, Garam, dan Lemak." https://ayosehat.kemkes.go.id/penting-ini-yang-perlu-anda-ketahui-mengenai-konsumsi-gula-garam-dan-lemak

2. Open Food Facts. "Product Opener API Documentation." https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/

---

**End of Product Requirements Document – Cheegie**
