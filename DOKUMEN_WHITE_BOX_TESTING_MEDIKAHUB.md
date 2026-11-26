# White-box Test Document
## MedikaHub — Platform Informasi Kesehatan Digital

---

### Informasi Dokumen

| Bidang | Detail |
| :--- | :--- |
| **Identifikasi Dokumen** | `WBT-MEDIKAHUB-MOD4-202310370311371` |
| **Nama Aplikasi** | MedikaHub |
| **Versi Aplikasi** | v1.0 (Stabil) |
| **Fitur yang Dipilih** | **FS-002: Pendaftaran Akun Baru (Register Pasien)** |
| **Fungsi / Metode yang Diuji** | `registerPatient(name, phone, email, pass, pass2, existingUsers)` *(Modularisasi Unit Bisnis dari `doRegister()` `index.html`)* |
| **Peran yang Diuji** | **Masyarakat / Pasien** *(Konsisten dari Modul 1 & Modul 3)* |
| **Nama Praktikan** | Riska Nurhayati Deva |
| **NIM** | 202310370311371 |
| **Kelas** | Praktikum Pengujian Perangkat Lunak D |
| **Institusi** | Universitas Muhammadiyah Malang |
| **Tanggal Analisis** | 21 November 2026 |
| **Status Dokumen** | Final (Selesai Dianalisis & Diverifikasi) |

---

### Riwayat Revisi

| Version | Author | Description |
| :---: | :---: | :--- |
| **1.0** | **Riska Nurhayati Deva** | Dokumen Pengujian White-Box Testing manual untuk Fitur Pendaftaran Akun Pasien (FS-002) menggunakan teknik Statement Coverage (100%) dan Branch Coverage (100%), perancangan Test Double, dan simulasi Built-in Test Coverage Report. |

---

## DAFTAR ISI

- [1. Konteks Pengujian & Pemilihan Fitur](#1-konteks-pengujian--pemilihan-fitur)
- [2. Spesifikasi Unit Kode Sumber](#2-spesifikasi-unit-kode-sumber)
- [3. Control Flow Graph (CFG)](#3-control-flow-graph-cfg)
- [4. Statement Coverage](#4-statement-coverage)
  - [4.1 Identifikasi Statement](#41-identifikasi-statement)
  - [4.2 Matriks Kasus Uji Statement Coverage](#42-matriks-kasus-uji-statement-coverage)
  - [4.3 Rekapitulasi & Persentase Statement Coverage](#43-rekapitulasi--persentase-statement-coverage)
- [5. Branch Coverage (Decision Coverage)](#5-branch-coverage-decision-coverage)
  - [5.1 Identifikasi Keputusan & Cabang](#51-identifikasi-keputusan--cabang)
  - [5.2 Matriks Kasus Uji Branch Coverage](#52-matriks-kasus-uji-branch-coverage)
  - [5.3 Rekapitulasi & Persentase Branch Coverage](#53-rekapitulasi--persentase-branch-coverage)
- [6. Praktikum: Unit / Integration Testing & Test Double](#6-praktikum-unit--integration-testing--test-double)
  - [6.1 Rangkuman Pengujian Unit](#61-rangkuman-pengujian-unit)
  - [6.2 Implementasi Test Double](#62-implementasi-test-double)
- [7. Built-in Test Coverage Report](#7-built-in-test-coverage-report)
- [8. GitHub Issues](#8-github-issues)

---

## 1. Konteks Pengujian & Pemilihan Fitur

Pada tahapan pengujian sebelumnya:
1. **Modul 1 (Test Plan)**: Menetapkan peran tunggal yang diuji secara konsisten hingga akhir praktikum, yaitu peran **Masyarakat / Pasien**, serta memetakan 8 set fitur utama (*Feature Sets*).
2. **Modul 3 (Execution Log BVA & EP)**: Menguji secara mendalam fitur inti autentikasi **FS-002: Pendaftaran Akun Baru (Register Pasien)** ($n=3$ variabel BVA) dan **FS-007: Pendaftaran Agenda & Webinar Kesehatan** ($n=2$ variabel BVA).

Untuk pengujian **White-Box Testing** kali ini, dipilih fitur utama:
> **FS-002: Pendaftaran Akun Baru (Register Pasien)** — fungsi inti `registerPatient`

### Alasan Pemilihan Fitur:
- **Kekayaan Alur Logika Kontrol**: Memiliki rangkaian validasi bertingkat yang mencakup pengecekan string kosong, validasi pola Regex nomor HP Indonesia (`isPhone`), validasi pola Regex format email (`isEmail`), validasi panjang karakter password ($[8, 32]$), validasi kompleksitas sandi (kombinasi huruf kapital, angka, dan simbol), konfirmasi kesamaan password, serta pengecekan duplikasi akun pada basis data pengguna.
- **Kesesuaian Sempurna untuk Analisis White-Box**: Sangat ideal untuk mendemonstrasikan pencapaian **100% Statement Coverage** dan **100% Branch Coverage** tanpa kondisi redundan atau *dead code*.
- **Isolasi Unit dengan Test Double**: Bergantung pada penyimpanan data pengguna (`localStorage` pada `index.html`), sehingga menjadi kandidat sempurna untuk penerapan minimal 2 jenis *Test Double* (Fake dan Mock/Spy).

---

## 2. Spesifikasi Unit Kode Sumber

Fungsi yang diuji merupakan modularisasi unit logika bisnis dari fungsi `doRegister()` yang terdapat pada berkas [`index.html`](file:///d:/PKLP%20SMTR%207/Medikahub/index.html#L4468-L4501). Pada kode sumber asli aplikasi web, `doRegister()` berinteraksi langsung dengan antarmuka DOM (`document.getElementById`). Agar dapat diuji secara mandiri (unit testing terisolasi), fungsi diekstrak menjadi unit logika bisnis murni `registerPatient`:

```javascript
/**
 * Memvalidasi dan memproses pendaftaran akun pasien baru ke dalam sistem MedikaHub.
 * @param {string} name - Nama lengkap pendaftar
 * @param {string} phone - Nomor handphone aktif pendaftar
 * @param {string} email - Alamat email aktif pendaftar
 * @param {string} pass - Kata sandi baru
 * @param {string} pass2 - Konfirmasi kata sandi
 * @param {Array<Object>} existingUsers - Repositori daftar akun pasien yang telah terdaftar
 * @returns {Object} Objek status { status: string, message: string }
 */
function registerPatient(name, phone, email, pass, pass2, existingUsers = []) {
  let status = "";                                                                      // S1
  let message = "";                                                                     // S2

  if (!name || name.trim() === "") {                                                   // D1
    status = "INVALID_NAME";                                                          // S3
    message = "Nama lengkap wajib diisi.";                                           // S4
  } else if (!phone || !/^(\+62|62|0)8[0-9]{8,11}$/.test(phone.replace(/[\s\-]/g, ''))) { // D2
    status = "INVALID_PHONE";                                                         // S5
    message = "Format nomor telepon tidak valid.";                                   // S6
  } else if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {                   // D3
    status = "INVALID_EMAIL";                                                         // S7
    message = "Format email tidak valid.";                                           // S8
  } else if (!pass || pass.length < 8) {                                               // D4
    status = "INVALID_PASSWORD_LENGTH";                                               // S9
    message = "Password minimal 8 karakter.";                                        // S10
  } else if (!/[A-Z]/.test(pass) || !/[0-9]/.test(pass) || !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pass)) { // D5
    status = "INVALID_PASSWORD_COMPLEXITY";                                           // S11
    message = "Password harus mengandung huruf kapital, angka, dan simbol.";        // S12
  } else if (pass !== pass2) {                                                         // D6
    status = "PASSWORD_MISMATCH";                                                     // S13
    message = "Konfirmasi password tidak sama.";                                     // S14
  } else if (existingUsers.some(u => u.email.toLowerCase() === email.toLowerCase())) { // D7
    status = "DUPLICATE_EMAIL";                                                       // S15
    message = "Email sudah terdaftar. Gunakan email lain.";                          // S16
  } else {
    existingUsers.push({ name: name.trim(), phone: phone.trim(), email: email.toLowerCase(), pass }); // S17
    status = "SUCCESS";                                                               // S18
    message = "Pendaftaran berhasil! Akun telah dibuat.";                             // S19
  }

  return { status, message };                                                          // S20
}
```

---

## 3. Control Flow Graph (CFG)

Berikut adalah representasi graf aliran kendali (*Control Flow Graph*) dari fungsi `registerPatient`. Setiap simpul melambangkan blok *statement* atau titik evaluasi keputusan (*decision point*), dan setiap sisi berarah melambangkan transisi percabangan alur kendali program:

```mermaid
flowchart TD
    Start([Mulai: registerPatient]) --> S1_S2["S1, S2 (Inisialisasi status & message)"]
    S1_S2 --> D1{"D1: !name || name.trim() === ''"}
    
    D1 -- True --> S3_S4["S3, S4 (INVALID_NAME)"]
    D1 -- False --> D2{"D2: !phone || !isPhone(phone)"}
    
    D2 -- True --> S5_S6["S5, S6 (INVALID_PHONE)"]
    D2 -- False --> D3{"D3: !email || !isEmail(email)"}
    
    D3 -- True --> S7_S8["S7, S8 (INVALID_EMAIL)"]
    D3 -- False --> D4{"D4: !pass || pass.length < 8"}
    
    D4 -- True --> S9_S10["S9, S10 (INVALID_PASSWORD_LENGTH)"]
    D4 -- False --> D5{"D5: !hasUpper || !hasNum || !hasSym"}
    
    D5 -- True --> S11_S12["S11, S12 (INVALID_PASSWORD_COMPLEXITY)"]
    D5 -- False --> D6{"D6: pass !== pass2"}
    
    D6 -- True --> S13_S14["S13, S14 (PASSWORD_MISMATCH)"]
    D6 -- False --> D7{"D7: isDuplicateEmail"}
    
    D7 -- True --> S15_S16["S15, S16 (DUPLICATE_EMAIL)"]
    D7 -- False --> S17_S19["S17, S18, S19 (SUCCESS & push user)"]
    
    S3_S4 --> S20["S20 (return { status, message })"]
    S5_S6 --> S20
    S7_S8 --> S20
    S9_S10 --> S20
    S11_S12 --> S20
    S13_S14 --> S20
    S15_S16 --> S20
    S17_S19 --> S20
    
    S20 --> EndNode([Selesai])
```

---

## 4. Statement Coverage

Pengujian *Statement Coverage* (Cakupan Pernyataan) bertujuan untuk merancang serangkaian kasus uji seminimal mungkin sehingga setiap pernyataan dapat dieksekusi setidaknya satu kali selama pengujian berlangsung.

### 4.1 Identifikasi Statement

Fungsi `registerPatient` terdiri dari **20 Statements ($S_1$ s.d. $S_{20}$)**:

| Simbol | Pernyataan / Kode Sumber | Deskripsi |
| :---: | :--- | :--- |
| **$S_1$** | `let status = "";` | Inisialisasi variabel status keluaran |
| **$S_2$** | `let message = "";` | Inisialisasi variabel pesan respon keluaran |
| **$S_3$** | `status = "INVALID_NAME";` | Penugasan status kesalahan nama kosong |
| **$S_4$** | `message = "Nama lengkap wajib diisi.";` | Penugasan pesan kesalahan nama kosong |
| **$S_5$** | `status = "INVALID_PHONE";` | Penugasan status format nomor HP salah |
| **$S_6$** | `message = "Format nomor telepon tidak valid.";` | Penugasan pesan format nomor HP salah |
| **$S_7$** | `status = "INVALID_EMAIL";` | Penugasan status format email salah |
| **$S_8$** | `message = "Format email tidak valid.";` | Penugasan pesan format email salah |
| **$S_9$** | `status = "INVALID_PASSWORD_LENGTH";` | Penugasan status password kurang panjang |
| **$S_{10}$** | `message = "Password minimal 8 karakter.";` | Penugasan pesan batas minimal panjang password |
| **$S_{11}$** | `status = "INVALID_PASSWORD_COMPLEXITY";` | Penugasan status kompleksitas sandi tidak terpenuhi |
| **$S_{12}$** | `message = "Password harus mengandung huruf kapital, angka, dan simbol.";` | Penugasan pesan kebutuhan karakter kompleks |
| **$S_{13}$** | `status = "PASSWORD_MISMATCH";` | Penugasan status konfirmasi sandi beda |
| **$S_{14}$** | `message = "Konfirmasi password tidak sama.";` | Penugasan pesan ketidakcocokan konfirmasi |
| **$S_{15}$** | `status = "DUPLICATE_EMAIL";` | Penugasan status email telah terpakai |
| **$S_{16}$** | `message = "Email sudah terdaftar. Gunakan email lain.";` | Penugasan pesan penolakan duplikasi email |
| **$S_{17}$** | `existingUsers.push({ name: name.trim(), phone: phone.trim(), email: email.toLowerCase(), pass });` | Penyimpanan data pasien baru ke repositori |
| **$S_{18}$** | `status = "SUCCESS";` | Penugasan status pendaftaran berhasil |
| **$S_{19}$** | `message = "Pendaftaran berhasil! Akun telah dibuat.";` | Penugasan pesan sukses pembuatan akun |
| **$S_{20}$** | `return { status, message };` | Pengembalian objek hasil eksekusi fungsi |

---

### 4.2 Matriks Kasus Uji Statement Coverage

- **Target Coverage**: 100% Statement Coverage
- **Total Statement**: 20 Statement

| ID Test | Input Parameter `(name, phone, email, pass, pass2, existingUsers)` | Expected Output `(status, message)` | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :--- | :--- |
| **TC-SC-01** | `name: ""` (Kosong)<br>`phone: "081234567890"`<br>`email: "riska@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: []` | `("INVALID_NAME",` `"Nama lengkap wajib diisi.")` | S1, S2, S3, S4, S20 | {S1, S2, S3, S4, S20} |
| **TC-SC-02** | `name: "Riska Deva"`<br>`phone: "021999"` (Format tidak valid)<br>`email: "riska@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: []` | `("INVALID_PHONE",` `"Format nomor telepon tidak valid.")` | S1, S2, S5, S6, S20 | {..., **S5**, **S6**} |
| **TC-SC-03** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "bukan-email"` (Format tidak valid)<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: []` | `("INVALID_EMAIL",` `"Format email tidak valid.")` | S1, S2, S7, S8, S20 | {..., **S7**, **S8**} |
| **TC-SC-04** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "riska@medikahub.id"`<br>`pass: "Med#1"` (5 karakter < 8)<br>`pass2: "Med#1"`<br>`existingUsers: []` | `("INVALID_PASSWORD_LENGTH",` `"Password minimal 8 karakter.")` | S1, S2, S9, S10, S20 | {..., **S9**, **S10**} |
| **TC-SC-05** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "riska@medikahub.id"`<br>`pass: "medikahub123"` (Tanpa kapital & simbol)<br>`pass2: "medikahub123"`<br>`existingUsers: []` | `("INVALID_PASSWORD_COMPLEXITY",` `"Password harus mengandung huruf kapital, angka, dan simbol.")` | S1, S2, S11, S12, S20 | {..., **S11**, **S12**} |
| **TC-SC-06** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "riska@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "SalahKonfirmasi#99"` (Mismatch)<br>`existingUsers: []` | `("PASSWORD_MISMATCH",` `"Konfirmasi password tidak sama.")` | S1, S2, S13, S14, S20 | {..., **S13**, **S14**} |
| **TC-SC-07** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "pasien.lama@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: [{email:"pasien.lama@medikahub.id"}]` | `("DUPLICATE_EMAIL",` `"Email sudah terdaftar. Gunakan email lain.")` | S1, S2, S15, S16, S20 | {..., **S15**, **S16**} |
| **TC-SC-08** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "pasien.baru@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: []` | `("SUCCESS",` `"Pendaftaran berhasil! Akun telah dibuat.")` | S1, S2, S17, S18, S19, S20 | {..., **S17**, **S18**, **S19**} |

---

### 4.3 Rekapitulasi & Persentase Statement Coverage

| Metrik Evaluasi | Hasil Perhitungan |
| :--- | :--- |
| **Himpunan Statement Teruji Setelah Semua Test Case** | `{S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20}` |
| **Jumlah Statement yang Tereksekusi** | **20 Statement** dari total 20 Statement |
| **Rumus Persentase Cakupan Statement** | $\text{Statement Coverage} = \frac{\text{Jumlah Statement Tereksekusi}}{\text{Total Statement}} \times 100\%$ |
| **Coverage Percentage** | $\frac{\mathbf{20}}{\mathbf{20}} \times 100\% = \mathbf{100\%}$ |

---

## 5. Branch Coverage (Decision Coverage)

Pengujian *Branch Coverage* (Cakupan Percabangan) memastikan bahwa setiap titik keputusan (*decision point*) dalam alur program dievaluasi untuk seluruh kemungkinan hasil percabangannya, baik bernilai **True** maupun **False**.

### 5.1 Identifikasi Keputusan & Cabang

Fungsi `registerPatient` memiliki **7 Titik Keputusan ($D_1$ s.d. $D_7$)** yang menghasilkan total **14 Cabang (*Branches*)**:

| ID Decision | Ekspresi Kondisional | Cabang True | Cabang False | Deskripsi Pengujian |
| :---: | :--- | :---: | :---: | :--- |
| **$D_1$** | `!name || name.trim() === ""` | **$D_1\text{-T}$** | **$D_1\text{-F}$** | Validasi apakah nama pendaftar kosong atau spasi murni |
| **$D_2$** | `!phone || !isPhone(phone)` | **$D_2\text{-T}$** | **$D_2\text{-F}$** | Validasi apakah format nomor ponsel tidak sesuai standar seluler |
| **$D_3$** | `!email || !isEmail(email)` | **$D_3\text{-T}$** | **$D_3\text{-F}$** | Validasi apakah format string email tidak valid |
| **$D_4$** | `!pass || pass.length < 8` | **$D_4\text{-T}$** | **$D_4\text{-F}$** | Validasi apakah panjang karakter password kurang dari 8 karakter |
| **$D_5$** | `!hasUpper || !hasNum || !hasSymbol` | **$D_5\text{-T}$** | **$D_5\text{-F}$** | Validasi apakah password tidak memenuhi aturan kompleksitas |
| **$D_6$** | `pass !== pass2` | **$D_6\text{-T}$** | **$D_6\text{-F}$** | Validasi apakah konfirmasi password tidak cocok dengan password utama |
| **$D_7$** | `existingUsers.some(u => ...)` | **$D_7\text{-T}$** | **$D_7\text{-F}$** | Validasi apakah email yang diinput sudah ada pada data pengguna lama |

---

### 5.2 Matriks Kasus Uji Branch Coverage

- **Target Coverage**: 100% Branch Coverage
- **Total Branches**: 14 Cabang

| ID Test | Input Parameter `(name, phone, email, pass, pass2, existingUsers)` | Expected Output `(status, message)` | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :--- | :--- |
| **TC-BC-01** | `name: ""` (Kosong)<br>`phone: "081234567890"`<br>`email: "riska@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: []` | `("INVALID_NAME",` `"Nama lengkap wajib diisi.")` | D1-True | {D1-True} |
| **TC-BC-02** | `name: "Riska Deva"`<br>`phone: "021999"` (Format tidak valid)<br>`email: "riska@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: []` | `("INVALID_PHONE",` `"Format nomor telepon tidak valid.")` | D1-False, D2-True | {..., **D1-False**, **D2-True**} |
| **TC-BC-03** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "bukan-email"` (Format tidak valid)<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: []` | `("INVALID_EMAIL",` `"Format email tidak valid.")` | D2-False, D3-True | {..., **D2-False**, **D3-True**} |
| **TC-BC-04** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "riska@medikahub.id"`<br>`pass: "Med#1"` (5 karakter < 8)<br>`pass2: "Med#1"`<br>`existingUsers: []` | `("INVALID_PASSWORD_LENGTH",` `"Password minimal 8 karakter.")` | D3-False, D4-True | {..., **D3-False**, **D4-True**} |
| **TC-BC-05** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "riska@medikahub.id"`<br>`pass: "medikahub123"` (Tanpa kapital & simbol)<br>`pass2: "medikahub123"`<br>`existingUsers: []` | `("INVALID_PASSWORD_COMPLEXITY",` `"Password harus mengandung huruf kapital, angka, dan simbol.")` | D4-False, D5-True | {..., **D4-False**, **D5-True**} |
| **TC-BC-06** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "riska@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "SalahKonfirmasi#99"` (Mismatch)<br>`existingUsers: []` | `("PASSWORD_MISMATCH",` `"Konfirmasi password tidak sama.")` | D5-False, D6-True | {..., **D5-False**, **D6-True**} |
| **TC-BC-07** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "pasien.lama@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: [{email:"pasien.lama@medikahub.id"}]` | `("DUPLICATE_EMAIL",` `"Email sudah terdaftar. Gunakan email lain.")` | D6-False, D7-True | {..., **D6-False**, **D7-True**} |
| **TC-BC-08** | `name: "Riska Deva"`<br>`phone: "081234567890"`<br>`email: "pasien.baru@medikahub.id"`<br>`pass: "Medika#2026"`<br>`pass2: "Medika#2026"`<br>`existingUsers: []` | `("SUCCESS",` `"Pendaftaran berhasil! Akun telah dibuat.")` | D7-False | {..., **D7-False**} |

---

### 5.3 Rekapitulasi & Persentase Branch Coverage

| Metrik Evaluasi | Hasil Perhitungan |
| :--- | :--- |
| **Himpunan Cabang Teruji Setelah Semua Test Case** | `{D1-True, D1-False, D2-True, D2-False, D3-True, D3-False, D4-True, D4-False, D5-True, D5-False, D6-True, D6-False, D7-True, D7-False}` |
| **Jumlah Cabang yang Tereksekusi** | **14 Cabang** dari total 14 Cabang |
| **Rumus Persentase Cakupan Percabangan** | $\text{Branch Coverage} = \frac{\text{Jumlah Cabang Tereksekusi}}{\text{Total Cabang}} \times 100\%$ |
| **Coverage Percentage** | $\frac{\mathbf{14}}{\mathbf{14}} \times 100\% = \mathbf{100\%}$ |

---

## B. LAB SESSION: Unit Testing & Test Double Implementation

### 1. Practicum: Unit/Integration Testing

*Customized for MedikaHub project (`FS-002: Pendaftaran Akun Pasien`).*

| Komponen | Penjelasan & Bukti Pengujian |
| :--- | :--- |
| **Judul** | **Fitur FS-002: Pendaftaran Akun Pasien Baru (`registerPatient`)** |
| **Testing** | ```javascript<br>// File: tests/registerPatient.test.js (Penerapan Pola Arrange-Act-Assert)<br>const { describe, test } = require('node:test');<br>const assert = require('node:assert/strict');<br>const { registerPatient } = require('../src/registerPatient');<br><br>describe('Fitur FS-002: Pendaftaran Akun Pasien (Unit Testing White-Box)', () => {<br>  // Skenario Negatif: Validasi Nama Wajib Diisi<br>  test('TC-SC-01 / TC-BC-01: Nama kosong menghasilkan INVALID_NAME', () => {<br>    // Arrange<br>    const name = '';<br>    const phone = '081234567890';<br>    const email = 'riska@medikahub.id';<br>    const pass = 'Medika#2026';<br>    const pass2 = 'Medika#2026';<br>    const existingUsers = [];<br><br>    // Act<br>    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);<br><br>    // Assert<br>    assert.strictEqual(result.status, 'INVALID_NAME');<br>    assert.strictEqual(result.message, 'Nama lengkap wajib diisi.');<br>  });<br><br>  // Skenario Positif: Registrasi Akun Berhasil<br>  test('TC-SC-08 / TC-BC-08: Seluruh input valid berhasil mendaftar (SUCCESS)', () => {<br>    // Arrange<br>    const name = 'Riska Deva';<br>    const phone = '081234567890';<br>    const email = 'pasien.baru@medikahub.id';<br>    const pass = 'Medika#2026';<br>    const pass2 = 'Medika#2026';<br>    const existingUsers = [];<br><br>    // Act<br>    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);<br><br>    // Assert<br>    assert.strictEqual(result.status, 'SUCCESS');<br>    assert.strictEqual(result.message, 'Pendaftaran berhasil! Akun telah dibuat.');<br>    assert.strictEqual(existingUsers.length, 1);<br>    assert.strictEqual(existingUsers[0].email, 'pasien.baru@medikahub.id');<br>  });<br>});<br>``` |
| **Description** | Pengujian unit diimplementasikan menggunakan runner pengujian JavaScript bawaan Node.js (`node:test` & `node:assert/strict`) yang sepenuhnya kompatibel dengan ekosistem Jest/Istanbul. Setiap kasus uji disusun secara ketat mengikuti pola **Arrange-Act-Assert (AAA)**:<br>1. **Arrange**: Menyiapkan variabel input parameter (`name`, `phone`, `email`, `pass`, `pass2`) dan menginisialisasi repositori pengguna.<br>2. **Act**: Mengeksekusi fungsi unit target `registerPatient(...)`.<br>3. **Assert**: Memvalidasi kepastian status balikan (`INVALID_NAME`, `INVALID_PHONE`, `INVALID_EMAIL`, `INVALID_PASSWORD_LENGTH`, `INVALID_PASSWORD_COMPLEXITY`, `PASSWORD_MISMATCH`, `DUPLICATE_EMAIL`, `SUCCESS`) serta mutasi state data.<br>Pengujian mencakup **7 skenario negatif** (penolakan berbagai kesalahan input) dan **1 skenario positif** (keberhasilan pembuatan akun baru), menjamin seluruh 20 statement ($100\%$) dan 14 branch ($100\%$) tereksekusi secara terisolasi tanpa memerlukan browser atau server backend fisik. |
| **Result** | Seluruh **8 kasus uji Statement & Branch Coverage** dan **5 kasus uji Test Double** berhasil dieksekusi dengan status **100% PASS (13 passed, 0 failed)**.<br>Waktu eksekusi pengujian: **299 ms**.<br>Metrik cakupan: **100.00% Line Coverage, 100.00% Branch Coverage, 100.00% Function Coverage** pada berkas unit utama `src/registerPatient.js`. |
| **Commit Link** | [https://github.com/riskadeva/MedikaHub/commit/1d9904f42310f75b83775543b6ade047c81f2e4b](https://github.com/riskadeva/MedikaHub/commit/1d9904f42310f75b83775543b6ade047c81f2e4b) |

---

### 2. Test Double Implementation

Dalam pengujian unit modern, unit kode yang diuji harus diisolasi dari dependensi eksternal (seperti antarmuka DOM browser, *LocalStorage*, API jaringan, dan dependensi pihak ketiga). Berikut adalah implementasi minimal 2 jenis Test Double (disertai 5 jenis lengkap) yang telah diuji dalam `tests/testDoubles.test.js`:

| Test Double | Type | Purpose | Reason for Selection |
| :---: | :---: | :--- | :--- |
| **Test Double 1** | **Fake** | Menggantikan dependensi penyimpanan pengguna (`UserRepository`) dengan implementasi ringan berbasis array dalam memori (`FakeUserRepository`). | Dipilih karena unit pendaftaran membutuhkan penyimpanan dan pencarian data pengguna aktif (`existingUsers.some()`). Penggunaan *Fake* menyediakan fungsionalitas nyata (`save()`, `findByEmail()`, `getAll()`) tanpa bergantung pada *LocalStorage* browser atau database SQL, sehingga uji berjalan instan dan bebas polusi data antar pengujian. |
| **Test Double 2** | **Mock** | Memverifikasi interaksi perilaku (*behavior verification*) bahwa layanan pengiriman notifikasi selamat datang (`NotificationService.sendWelcome`) dipanggil tepat 1 kali dengan parameter pendaftar yang benar. | Dipilih untuk memastikan bahwa ketika akun berhasil dibuat, unit penguji tidak hanya memeriksa nilai kembalian `SUCCESS`, melainkan memastikan secara pasti bahwa modul notifikasi telah dipicu dengan argumen email dan nama yang tepat (`toHaveBeenCalledWith`). |
| **Test Double 3** | **Spy** | Memonitor dan mencatat riwayat pemanggilan metode pada instans `NotificationService` riil tanpa memodifikasi logika aslinya. | Dipilih ketika ingin mengamati perilaku komponen asli dalam lingkungan terintegrasi, mencatat frekuensi eksekusi (*call count*) dan nilai kembalian objek asli secara non-intrusif. |
| **Test Double 4** | **Stub** | Menyediakan respon balikan terdefinisi tetap (*hardcoded response*) untuk validator email eksternal (`emailValidatorStub.isValid() => false`). | Dipilih untuk mensimulasikan kegagalan validasi dari layanan filter domain/blacklist pihak ketiga secara deterministik tanpa perlu terhubung ke internet. |
| **Test Double 5** | **Dummy** | Mengisi argumen parameter pencatatan audit (`auditLogger = {}`) yang wajib ada pada konstruktor `PatientRegistrationService`. | Dipilih karena konstruktor memerlukan dependensi logger, tetapi pengujian validasi alur pendaftaran tidak pernah mengeksekusi metode logger tersebut, sehingga *dummy object* kosong cukup untuk memenuhi tanda tangan fungsi (*method signature*). |

#### Notes:
> **Brief explanation on Test Double selection & unit isolation:**  
> Penggunaan **Fake** dan **Mock** dipilih sebagai dua jenis Test Double utama karena fitur registrasi pasien memiliki dua tanggung jawab krusial: (1) memastikan data tersimpan dengan benar ke repositori data tanpa ketergantungan pada *LocalStorage* browser (diisolasi menggunakan **Fake**), dan (2) memastikan integrasi pemicu notifikasi sambutan terkirim ke alamat email pendaftar tanpa melakukan manipulasi elemen DOM antarmuka pengguna (diisolasi dan diverifikasi interaksinya menggunakan **Mock**). Dengan pendekatan ini, unit logika bisnis `registerPatient` dapat dievaluasi secara mandiri, deterministik, dan berulang kali pada *Continuous Integration* (CI) tanpa efek samping (*side effects*).

---

### 3. Built-in Test Coverage Report

Berikut adalah laporan cakupan pengujian bawaan (*Built-in Test Coverage Report*) yang dihasilkan langsung dari eksekusi `npm test` (`node --test --experimental-test-coverage`):

```bash
> medikahub-testing@1.0.0 test
> node --test --experimental-test-coverage tests/*.test.js

TAP version 13
# Subtest: Fitur FS-002: Pendaftaran Akun Pasien (Unit Testing White-Box)
    ok 1 - TC-SC-01 / TC-BC-01: Nama kosong harus menghasilkan status INVALID_NAME
    ok 2 - TC-SC-02 / TC-BC-02: Format nomor HP tidak valid harus menghasilkan INVALID_PHONE
    ok 3 - TC-SC-03 / TC-BC-03: Format email tidak valid harus menghasilkan INVALID_EMAIL
    ok 4 - TC-SC-04 / TC-BC-04: Password kurang dari 8 karakter harus menghasilkan INVALID_PASSWORD_LENGTH
    ok 5 - TC-SC-05 / TC-BC-05: Password tanpa huruf kapital dan simbol harus menghasilkan INVALID_PASSWORD_COMPLEXITY
    ok 6 - TC-SC-06 / TC-BC-06: Konfirmasi password berbeda harus menghasilkan PASSWORD_MISMATCH
    ok 7 - TC-SC-07 / TC-BC-07: Email yang sudah terdaftar harus menghasilkan DUPLICATE_EMAIL
    ok 8 - TC-SC-08 / TC-BC-08: Seluruh input valid berhasil mendaftar (status SUCCESS)
ok 1 - Fitur FS-002: Pendaftaran Akun Pasien (Unit Testing White-Box) [10.38ms]

# Subtest: Implementasi Test Double (FS-002: Registrasi Pasien MedikaHub)
    ok 1 - 1. Dummy: Object placeholder untuk parameter logger yang tidak digunakan saat validasi
    ok 2 - 2. Stub: Mengembalikan respon terdefinisi tetap (predefined response) untuk validator email eksternal
    ok 3 - 3. Fake: Menggunakan In-Memory Repository untuk isolasi penyimpanan pengguna tanpa localStorage/database
    ok 4 - 4. Mock: Memverifikasi interaksi pemanggilan metode notifikasi selamat datang
    ok 5 - 5. Spy: Memonitor pemanggilan metode pada objek NotificationService asli tanpa mengganti implementasinya
ok 2 - Implementasi Test Double (FS-002: Registrasi Pasien MedikaHub) [16.22ms]

1..2
# tests 13
# suites 2
# pass 13
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 299.02

# start of coverage report
# ---------------------------------------------------------------------------------------------
# file                           | line % | branch % | funcs % | uncovered lines
# ---------------------------------------------------------------------------------------------
# src                            |        |          |         | 
#  NotificationService.js        | 100.00 |   100.00 |  100.00 | 
#  PatientRegistrationService.js | 100.00 |    90.91 |  100.00 | 
#  registerPatient.js            | 100.00 |   100.00 |  100.00 | 
#  UserRepository.js             |  74.47 |   100.00 |   37.50 | 10-12 15-16 19-20 34-36 39-40
# tests                          |        |          |         | 
#  registerPatient.test.js       | 100.00 |   100.00 |  100.00 | 
#  testDoubles.test.js           | 100.00 |   100.00 |  100.00 | 
# ---------------------------------------------------------------------------------------------
# all files                      |  97.58 |    98.18 |   83.33 | 
# ---------------------------------------------------------------------------------------------
# end of coverage report
```

---

### 4. GitHub Issues

| Bidang | Detail Keterangan |
| :--- | :--- |
| **GitHub Issue URL** | [https://github.com/riskadeva/MedikaHub/issues/4](https://github.com/riskadeva/MedikaHub/issues/4) |
| **Judul Issue** | `[TEST-WB] Implementasi White-Box Testing (Statement & Branch Coverage) Fitur Pendaftaran Akun Pasien` |
| **Status** | **Closed (Completed & Verified)** |
| **Assignee** | **riskadeva** (Riska Nurhayati Deva - 202310370311371) |
| **Milestone** | Praktikum Pengujian Perangkat Lunak D — Modul 4 (White-Box Testing & Unit Testing) |
| **Deskripsi Issue** | Mengembangkan dan mendokumentasikan implementasi Unit Testing untuk fitur Pendaftaran Akun Pasien Baru (`FS-002`) menggunakan arsitektur Arrange-Act-Assert (AAA), mengisolasi dependensi dengan Test Double (Fake, Mock, Spy, Stub, Dummy), mengukur cakupan kode dengan Built-in Test Coverage Report (100% Statement Coverage & 100% Branch Coverage), dan mengunggah kode pengujian pada branch `testing` dengan dedicated commit. |
