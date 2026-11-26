# Dokumen Execution Log BVA, EP, dan Test Artifact (Modul 3)
## MedikaHub — Platform Informasi Kesehatan Digital

---

### Informasi Dokumen

| Bidang | Detail |
| :--- | :--- |
| **Identifikasi Dokumen** | `EXEC-LOG-MEDIKAHUB-MOD3-202310370311371` |
| **Nama Aplikasi** | MedikaHub |
| **Versi Aplikasi** | v1.0 (Stabil untuk Pengujian Black Box) |
| **Peran yang Diuji** | **Masyarakat / Pasien** *(Konsisten dari Modul 1)* |
| **Nama Praktikan** | Riska Nurhayati Deva |
| **NIM** | 202310370311371 |
| **Kelas** | Praktikum Pengujian Perangkat Lunak D |
| **Institusi** | Universitas Muhammadiyah Malang |
| **Tanggal Eksekusi** | 11 November 2026 |
| **File Workbook Excel** | [`MODUL_3_EXECUTION_LOG_BVA_EP_MEDIKAHUB.xlsx`](file:///d:/PKLP%20SMTR%207/Medikahub/MODUL_3_EXECUTION_LOG_BVA_EP_MEDIKAHUB.xlsx) |
| **Status Dokumen** | Final (Selesai Dieksekusi & Diverifikasi) |

---

## 1. Ringkasan Eksekutif & Kepatuhan Aturan Modul 3

Dokumen ini dan workbook pendampingnya [`MODUL_3_EXECUTION_LOG_BVA_EP_MEDIKAHUB.xlsx`](file:///d:/PKLP%20SMTR%207/Medikahub/MODUL_3_EXECUTION_LOG_BVA_EP_MEDIKAHUB.xlsx) disusun untuk memenuhi seluruh instruksi dan aturan wajib **Modul 3 — Execution Log BVA, EP, dan Test Artifact** pada mata kuliah Praktikum Pengujian Perangkat Lunak D.

Sesuai permintaan pengujian **lebih dari 1 fitur**, pengujian ini menguji secara mendalam **2 (dua) fitur utama** dengan profil interaksi dan batasan input yang berbeda:
1. **Fitur 1 (FS-002)**: **Pendaftaran Akun Baru (Register Pasien)** — Fitur autentikasi inti dengan validasi multi-syarat ($n = 3$ variabel BVA).
2. **Fitur 2 (FS-007)**: **Pendaftaran Agenda & Webinar Kesehatan** — Fitur transaksi registrasi publik dengan batasan regex diskrit ($n = 2$ variabel BVA).

### Tabel Kepatuhan Aturan Wajib Modul 3

| No. | Aturan Wajib | Pemeriksaan Praktikum | Realisasi pada Proyek MedikaHub | Status |
| :---: | :--- | :--- | :--- | :---: |
| 1 | **BVA = 4n+1** | $n$ adalah jumlah variabel input independen. Hitung $4n+1$ sesuai $n$ milikmu. | **Fitur 1 ($n=3$)**: $4(3)+1 = \mathbf{13\text{ TC}}$<br>**Fitur 2 ($n=2$)**: $4(2)+1 = \mathbf{9\text{ TC}}$<br>Total BVA = $\mathbf{22\text{ Test Case}}$. | **PATUH** |
| 2 | **EP Tanpa Rumus Baku** | Jumlah partisi dan test case EP mengikuti analisis fitur sendiri. | Partisi valid dan invalid dianalisis dari aturan bisnis antarmuka dan source code (`index.html`). Total EP = $\mathbf{26\text{ Test Case}}$. | **PATUH** |
| 3 | **Weak Robust EP** | Satu invalid per kasus. Input lain tetap valid ketika satu partisi invalid diuji. | Setiap test case kegagalan hanya menguji tepat 1 partisi invalid, sementara variabel lainnya berada pada partisi valid baseline untuk mencegah *error masking*. | **PATUH** |
| 4 | **Rancangan & Eksekusi 1 Sheet** | Sheet `04_Rancangan_dan_Eksekusi` memuat kolom desain dan hasil aktual bersama. | Sheet 04 memuat seluruh 48 test case lengkap dengan Test Steps, Test Data, Expected Result, Actual Result, dan Status. | **PATUH** |
| 5 | **Incident Hanya untuk Defect Diamati** | Jangan membuat defect fiktif. | Seluruh 3 laporan defect (**INC-001**, **INC-002**, **INC-003**) berasal dari bug dan celah validasi nyata yang ditemukan saat eksekusi kode JavaScript `index.html`. | **PATUH** |

---

## 2. Struktur Sheet Workbook Excel

Urutan sheet pada workbook [`MODUL_3_EXECUTION_LOG_BVA_EP_MEDIKAHUB.xlsx`](file:///d:/PKLP%20SMTR%207/Medikahub/MODUL_3_EXECUTION_LOG_BVA_EP_MEDIKAHUB.xlsx) disusun persis mengikuti standar instruksi modul:

```mermaid
flowchart LR
    S1["01_Proyek"] --> S2["02_BVA"]
    S2 --> S3["03_EP"]
    S3 --> S4["04_Rancangan_dan_Eksekusi"]
    S4 --> S5["05_Traceability"]
    S5 --> S6["06_Indeks_Incident"]
```

1. **`01_Proyek`**: Berisi metadata proyek, cakupan multi-fitur, rekapitulasi metrik eksekusi, dan definisi status (Lulus, Gagal, Terblokir).
2. **`02_BVA`**: Perancangan Boundary Value Analysis dengan pembuktian formula $4n+1$ untuk kedua fitur ($13 + 9 = 22\text{ TC}$).
3. **`03_EP`**: Tabel identifikasi partisi ekivalensi (Valid & Invalid) serta rancangan kasus uji metode Weak Robust ($16 + 10 = 26\text{ TC}$).
4. **`04_Rancangan_dan_Eksekusi`**: Sheet master eksekusi yang menyatukan perancangan dan hasil aktual untuk seluruh **48 Test Case**.
5. **`05_Traceability`**: Matriks keterlacakan dari Kebutuhan (RQ Modul 1) $\rightarrow$ Fitur (FS) $\rightarrow$ Test Case $\rightarrow$ Status Uji.
6. **`06_Indeks_Incident`**: Indeks insiden serta laporan rinci (*Incident Reports*) untuk seluruh defect nyata yang diamati.

---

## 3. Boundary Value Analysis (BVA)

### 3.1 Fitur 1: FS-002 Pendaftaran Akun Baru (Register Pasien)
Form registrasi akun pasien memiliki 3 variabel kuantitatif independen ($n = 3$):
- **$V_1$**: Panjang Karakter Nama Lengkap (`regName`) $\in [1, 50]$
- **$V_2$**: Panjang Digit Nomor Telepon (`regPhone`) $\in [10, 13]$ (Format `08...`, regex: `/^(\+62|62|0)8[0-9]{8,11}$/`)
- **$V_3$**: Panjang Karakter Password (`regPass`) $\in [8, 32]$ (Syarat kompleksitas: kapital, angka, simbol)

$$N_{BVA} = 4n + 1 = 4(3) + 1 = 13\text{ Test Case}$$

| Variabel | Nama Field | Domain Valid | min | min+ | nom | max- | max |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **$V_1$** | `regName` (Nama Lengkap) | $[1, 50]$ | 1 | 2 | 20 | 49 | 50 |
| **$V_2$** | `regPhone` (Nomor Telepon) | $[10, 13]$ | 10 | 11 | 12 | 12 | 13 |
| **$V_3$** | `regPass` (Password Akun) | $[8, 32]$ | 8 | 9 | 12 | 31 | 32 |

#### Matriks Kasus Uji BVA Fitur 1 (13 Kasus Uji)
1. `TC-BVA-REG-01`: $V_1=min(1), V_2=nom(12), V_3=nom(12)$ $\rightarrow$ **Lulus**
2. `TC-BVA-REG-02`: $V_1=min+(2), V_2=nom(12), V_3=nom(12)$ $\rightarrow$ **Lulus**
3. `TC-BVA-REG-03`: $V_1=max-(49), V_2=nom(12), V_3=nom(12)$ $\rightarrow$ **Lulus**
4. `TC-BVA-REG-04`: $V_1=max(50), V_2=nom(12), V_3=nom(12)$ $\rightarrow$ **Lulus**
5. `TC-BVA-REG-05`: $V_1=nom(20), V_2=min(10), V_3=nom(12)$ $\rightarrow$ **Lulus**
6. `TC-BVA-REG-06`: $V_1=nom(20), V_2=min+(11), V_3=nom(12)$ $\rightarrow$ **Lulus**
7. `TC-BVA-REG-07`: $V_1=nom(20), V_2=max-(12), V_3=nom(12)$ $\rightarrow$ **Lulus**
8. `TC-BVA-REG-08`: $V_1=nom(20), V_2=max(13), V_3=nom(12)$ $\rightarrow$ **Lulus**
9. `TC-BVA-REG-09`: $V_1=nom(20), V_2=nom(12), V_3=min(8)$ $\rightarrow$ **Lulus**
10. `TC-BVA-REG-10`: $V_1=nom(20), V_2=nom(12), V_3=min+(9)$ $\rightarrow$ **Lulus**
11. `TC-BVA-REG-11`: $V_1=nom(20), V_2=nom(12), V_3=max-(31)$ $\rightarrow$ **Lulus**
12. `TC-BVA-REG-12`: $V_1=nom(20), V_2=nom(12), V_3=max(32)$ $\rightarrow$ **Lulus**
13. `TC-BVA-REG-13`: $V_1=nom(20), V_2=nom(12), V_3=nom(12)$ *(Nominal Baseline)* $\rightarrow$ **Lulus**

---

### 3.2 Fitur 2: FS-007 Pendaftaran Agenda & Webinar Kesehatan
Form registrasi webinar publik memiliki 2 variabel kuantitatif independen ($n = 2$):
- **$V_1$**: Panjang Karakter Nama Peserta (`formDaftarNama`) $\in [1, 50]$
- **$V_2$**: Panjang Digit Nomor HP WhatsApp (`formDaftarHp`) $\in [9, 15]$ (Sesuai regex: `/^[0-9+\-\s]{9,15}$/`)

$$N_{BVA} = 4n + 1 = 4(2) + 1 = 9\text{ Test Case}$$

| Variabel | Nama Field | Domain Valid | min | min+ | nom | max- | max |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **$V_1$** | `formDaftarNama` (Nama Peserta) | $[1, 50]$ | 1 | 2 | 20 | 49 | 50 |
| **$V_2$** | `formDaftarHp` (No HP WhatsApp) | $[9, 15]$ | 9 | 10 | 12 | 14 | 15 |

#### Matriks Kasus Uji BVA Fitur 2 (9 Kasus Uji)
1. `TC-BVA-WEB-01`: $V_1=min(1), V_2=nom(12)$ $\rightarrow$ **Lulus**
2. `TC-BVA-WEB-02`: $V_1=min+(2), V_2=nom(12)$ $\rightarrow$ **Lulus**
3. `TC-BVA-WEB-03`: $V_1=max-(49), V_2=nom(12)$ $\rightarrow$ **Lulus**
4. `TC-BVA-WEB-04`: $V_1=max(50), V_2=nom(12)$ $\rightarrow$ **Lulus**
5. `TC-BVA-WEB-05`: $V_1=nom(20), V_2=min(9)$ $\rightarrow$ **Lulus**
6. `TC-BVA-WEB-06`: $V_1=nom(20), V_2=min+(10)$ $\rightarrow$ **Lulus**
7. `TC-BVA-WEB-07`: $V_1=nom(20), V_2=max-(14)$ $\rightarrow$ **Lulus**
8. `TC-BVA-WEB-08`: $V_1=nom(20), V_2=max(15)$ $\rightarrow$ **Lulus**
9. `TC-BVA-WEB-09`: $V_1=nom(20), V_2=nom(12)$ *(Nominal Baseline)* $\rightarrow$ **Lulus**

---

## 4. Equivalence Partitioning (EP) — Weak Robust

Sesuai aturan **Weak Robust**, setiap pengujian partisi invalid dilakukan satu per satu (hanya satu variabel invalid per kasus), sedangkan seluruh variabel lainnya dipertahankan pada partisi valid baseline.

### 4.1 Identifikasi Partisi Fitur 1 (Register Pasien)
- **Nama (`regName`)**:
  - $P_{V1}$: String teks valid $[1, 50]$ karakter
  - $P_{I1}$: Kosong / whitespace
  - $P_{I2}$: Melebihi batas wajar (> 50 karakter)
- **Nomor Telepon (`regPhone`)**:
  - $P_{V2}$: Format seluler `08...` (10-13 digit)
  - $P_{I3}$: Kosong
  - $P_{I4}$: Terlalu pendek (< 10 digit)
  - $P_{I5}$: Terlalu panjang (> 13 digit)
  - $P_{I6}$: Mengandung karakter huruf / non-angka
- **Email (`regEmail`)**:
  - $P_{V3}$: Format email valid & belum terdaftar
  - $P_{I7}$: Kosong
  - $P_{I8}$: Format tanpa simbol `@` atau domain
  - $P_{I9}$: Email sudah terdaftar (duplikat)
- **Password (`regPass`)**:
  - $P_{V4}$: Panjang $\ge 8$, kapital, angka, simbol
  - $P_{I10}$: Kosong
  - $P_{I11}$: Panjang $< 8$ karakter
  - $P_{I12}$: Tanpa huruf kapital (A-Z)
  - $P_{I13}$: Tanpa angka (0-9)
  - $P_{I14}$: Tanpa simbol khusus
- **Konfirmasi Password (`regPass2`)**:
  - $P_{V5}$: Nilai sama persis dengan `regPass`
  - $P_{I15}$: Nilai berbeda dari `regPass`

**Total EP Fitur 1 = 16 Test Case** (1 Valid Baseline + 15 Weak Robust Invalid).  
*Hasil: 15 Lulus, 1 Gagal (`TC-EP-REG-03` $\rightarrow$ INC-001).*

---

### 4.2 Identifikasi Partisi Fitur 2 (Pendaftaran Webinar)
- **Nama Peserta (`formDaftarNama`)**:
  - $P_{VW1}$: String teks valid $[1, 50]$ karakter
  - $P_{IW1}$: Kosong
  - $P_{IW2}$: Melebihi batas (> 50 karakter)
- **Email Peserta (`formDaftarEmail`)**:
  - $P_{VW2}$: Format email valid & belum terdaftar pada agenda
  - $P_{IW3}$: Kosong
  - $P_{IW4}$: Format salah tanpa domain
  - $P_{IW5}$: Email sudah terdaftar pada webinar yang sama (duplikat)
- **No HP WhatsApp (`formDaftarHp`)**:
  - $P_{VW3A}$: Nomor HP terisi valid 9-15 digit
  - $P_{VW3B}$: Dikosongkan (Valid karena label form opsional)
  - $P_{IW6}$: Terlalu pendek (< 9 digit)
  - $P_{IW7}$: Terlalu panjang (> 15 digit)
  - $P_{IW8}$: Mengandung simbol murni tanpa digit angka (`+++++++++`)

**Total EP Fitur 2 = 10 Test Case** (2 Valid Baseline + 8 Weak Robust Invalid).  
*Hasil: 8 Lulus, 2 Gagal (`TC-EP-WEB-04` $\rightarrow$ INC-002, `TC-EP-WEB-10` $\rightarrow$ INC-003).*

---

## 5. Ringkasan Hasil Eksekusi Pengujian (Sheet 04)

Seluruh **48 test case** telah dieksekusi secara nyata terhadap kode sumber aplikasi MedikaHub (`index.html`).

| Kategori Pengujian | Fitur yang Diuji | Jumlah Test Case | Lulus | Gagal | Terblokir |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **BVA ($4n+1$)** | FS-002 (Register, $n=3$) | 13 | 13 | 0 | 0 |
| **BVA ($4n+1$)** | FS-007 (Webinar, $n=2$) | 9 | 9 | 0 | 0 |
| **EP (Weak Robust)** | FS-002 (Register) | 16 | 15 | 1 | 0 |
| **EP (Weak Robust)** | FS-007 (Webinar) | 10 | 8 | 2 | 0 |
| **TOTAL KESELURUHAN** | **2 Fitur Utama** | **48** | **45 (93.75%)** | **3 (6.25%)** | **0 (0.0%)** |

> [!NOTE]
> Rincian data uji, langkah klik, input aktual, dan pesan validasi per baris dapat diinspeksi secara lengkap pada sheet **`04_Rancangan_dan_Eksekusi`** di dalam file Excel.

---

## 6. Laporan Insiden Defect Nyata (Sheet 06)

Sesuai aturan **Aturan Wajib No. 5: Incident hanya untuk defect yang diamati. Jangan membuat defect fiktif**, ketiga defect di bawah ini ditemukan langsung dari pengujian dan analisis source code JavaScript pada [`index.html`](file:///d:/PKLP%20SMTR%207/Medikahub/index.html).

### 6.1 INC-001: Ketiadaan Validasi Batas Atas Panjang Nama pada Registrasi Akun
- **ID Fitur**: `FS-002` (Register Pasien)
- **Test Case Pemicu**: `TC-EP-REG-03`
- **Tingkat Keparahan / Severity**: `Medium`
- **Prioritas**: `Medium`
- **Langkah Reproduksi**:
  1. Buka form registrasi akun baru.
  2. Masukkan nama lengkap sebanyak 65 karakter: `"Riska Nurhayati Deva Mahasiswi Universitas Muhammadiyah Malang Jatim 2026"`.
  3. Masukkan field lain secara valid dan klik tombol **Daftar Akun**.
- **Hasil yang Diharapkan**: Sistem menampilkan error validasi bahwa nama maksimal 50 karakter.
- **Hasil Aktual**: Sistem meloloskan registrasi tanpa pesan error, dan string 65 karakter tersimpan utuh di `LocalStorage`.
- **Akar Masalah**: Fungsi `doRegister()` hanya memeriksa kelengkapan nama (`if (!name)`), tanpa batas panjang `if (name.length > 50)`.
- **Rekomendasi Perbaikan**: Pasang atribut `maxlength="50"` pada `#regName` dan tambahkan validasi JavaScript:
  ```javascript
  if (name.length > 50) {
    err.textContent = '⚠ Nama lengkap maksimal 50 karakter.';
    return;
  }
  ```

---

### 6.2 INC-002: Ketiadaan Validasi Batas Atas Panjang Nama Peserta pada Modal Webinar
- **ID Fitur**: `FS-007` (Pendaftaran Agenda & Webinar Kesehatan)
- **Test Case Pemicu**: `TC-EP-WEB-04`
- **Tingkat Keparahan / Severity**: `Medium`
- **Prioritas**: `Medium`
- **Langkah Reproduksi**:
  1. Buka modal pendaftaran webinar pada salah satu kartu agenda.
  2. Masukkan nama peserta teks sepanjang 60 karakter.
  3. Masukkan email valid dan nomor HP valid, lalu klik **Daftar Sekarang**.
- **Hasil yang Diharapkan**: Muncul pesan error validasi antarmuka bahwa nama peserta maksimal 50 karakter.
- **Hasil Aktual**: Pendaftaran berhasil diproses dan kuota pendaftar berkurang tanpa ada validasi batasan panjang nama.
- **Akar Masalah**: Fungsi `submitDaftar()` hanya mengecek `if (!nama)`.
- **Rekomendasi Perbaikan**: Tambahkan pengecekan `if (nama.length > 50)` pada `submitDaftar()` dan pasang atribut `maxlength="50"` pada elemen input `#formDaftarNama`.

---

### 6.3 INC-003: Celah Validasi Regex Nomor HP Meloloskan String Simbol Murni Tanpa Angka
- **ID Fitur**: `FS-007` (Pendaftaran Agenda & Webinar Kesehatan)
- **Test Case Pemicu**: `TC-EP-WEB-10`
- **Tingkat Keparahan / Severity**: `High`
- **Prioritas**: `High`
- **Langkah Reproduksi**:
  1. Buka modal pendaftaran webinar kesehatan.
  2. Masukkan nama lengkap valid (`Budi Santoso`) dan email valid (`budi.santoso@mail.com`).
  3. Masukkan nomor HP berupa 9 tanda tambah murni: `"+++++++++"`.
  4. Klik tombol **Daftar Sekarang**.
- **Hasil yang Diharapkan**: Sistem menolak input karena nomor telepon wajib memuat digit numerik dan berformat seluler valid (`⚠ Format nomor HP tidak valid.`).
- **Hasil Aktual**: Sistem menganggap `"+++++++++"` sebagai nomor HP valid! Pendaftaran sukses diproses dan data kotor (*dirty data*) tersimpan di storage serta terkirim ke spreadsheet pendaftar.
- **Akar Masalah**: Regex yang digunakan adalah:
  ```javascript
  if (hp && !/^[0-9+\-\s]{9,15}$/.test(hp))
  ```
  Karakter kelas `[0-9+\-\s]` mengizinkan kombinasi apa pun di dalam kurung siku tanpa mewajibkan adanya digit numerik. Akibatnya, string yang hanya berisi tanda `+`, `-`, atau spasi dinyatakan valid.
- **Rekomendasi Perbaikan**: Gunakan fungsi helper `isPhone(hp)` yang sudah tersedia di platform atau perbaiki regex menjadi:
  ```javascript
  if (hp && !/^(\+62|62|0)8[0-9]{8,11}$/.test(hp.replace(/[\s\-]/g, ''))) {
    err.textContent = '⚠ Format nomor HP tidak valid (contoh: 0812-3456-7890).';
    return;
  }
  ```

---

## 7. Lokasi Berkas & Cara Akses

1. **Workbook Excel Modul 3**:  
   [`d:\PKLP SMTR 7\Medikahub\MODUL_3_EXECUTION_LOG_BVA_EP_MEDIKAHUB.xlsx`](file:///d:/PKLP%20SMTR%207/Medikahub/MODUL_3_EXECUTION_LOG_BVA_EP_MEDIKAHUB.xlsx)  
   *(Dapat langsung dibuka di Microsoft Excel, WPS Office, atau Google Sheets)*.
2. **Dokumen Laporan Markdown**:  
   [`d:\PKLP SMTR 7\Medikahub\DOKUMEN_MODUL_3_EXECUTION_LOG_BVA_EP.md`](file:///d:/PKLP%20SMTR%207/Medikahub/DOKUMEN_MODUL_3_EXECUTION_LOG_BVA_EP.md).
3. **Source Code Aplikasi yang Diuji**:  
   [`d:\PKLP SMTR 7\Medikahub\index.html`](file:///d:/PKLP%20SMTR%207/Medikahub/index.html).
