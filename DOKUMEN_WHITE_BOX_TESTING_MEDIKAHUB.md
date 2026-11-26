# White-box Test Document
## MedikaHub — Platform Informasi Kesehatan Digital

| Version | Author | Description |
| :---: | :--- | :--- |
| **1** | **Riska Nurhayati Deva - 202310370311371** | Pre-Lab & Lab Session Modul 4: Analisis manual Statement Coverage dan Branch Coverage serta Implementasi Unit Testing & Test Double untuk 8 fitur MedikaHub (Login, Register, Forgot Password, Pencarian & Filter Dokter, Eksplorasi Artikel, Forum Diskusi, Pendaftaran Webinar, Peninjauan Modal Detail & Jadwal Dokter) |

---

## MedikaHub

---

## Statement Coverage

### 1. Fitur Login Pasien: `loginPatient()`
```javascript
function loginPatient(email, pass, users = []) {
  if (!email && !pass) {                                                                 // S1
    return { status: 'INVALID_EMPTY', message: 'Email dan password wajib diisi.' };      // S2
  }
  if (!email) {                                                                          // S3
    return { status: 'INVALID_EMAIL_EMPTY', message: 'Email wajib diisi.' };             // S4
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {                                       // S5
    return { status: 'INVALID_EMAIL_FORMAT', message: 'Format email tidak valid.' };     // S6
  }
  if (!pass) {                                                                           // S7
    return { status: 'INVALID_PASSWORD_EMPTY', message: 'Password wajib diisi.' };      // S8
  }

  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());     // S9
  if (!user) {                                                                           // S10
    return { status: 'USER_NOT_FOUND', message: 'Akun dengan email ini tidak ditemukan.' }; // S11
  }
  if (user.pass !== pass) {                                                              // S12
    return { status: 'WRONG_PASSWORD', message: 'Password yang Anda masukkan salah.' };  // S13
  }

  return {                                                                               // S14
    status: 'SUCCESS',
    message: 'Login berhasil! Selamat datang di MedikaHub.',
    user: { name: user.name, email: user.email, phone: user.phone }
  };
}
```
**Function**: `loginPatient()`  
**File**: `src/loginPatient.js` (branch `testing`)  
**Target**: 100% Statement Coverage  
**Total Statement**: 14  

| ID Test | Input | Expected Output | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-LG-S01** | `email = ""` (kosong), `pass = ""` (kosong) | `INVALID_EMPTY` | S1, S2 | {S1, S2} |
| **TC-LG-S02** | `email = ""` (kosong), `pass = "Medika#2026"` | `INVALID_EMAIL_EMPTY` | S1, S3, S4 | {S1 - S4} |
| **TC-LG-S03** | `email = "bukan-email"`, `pass = "Medika#2026"` | `INVALID_EMAIL_FORMAT` | S1, S3, S5, S6 | {S1 - S6} |
| **TC-LG-S04** | `email = "pasien@medikahub.id"`, `pass = ""` | `INVALID_PASSWORD_EMPTY` | S1, S3, S5, S7, S8 | {S1 - S8} |
| **TC-LG-S05** | `email = "tidakada@medikahub.id"`, `pass = "Medika#2026"`, user tidak terdaftar | `USER_NOT_FOUND` | S1, S3, S5, S7, S9, S10, S11 | {S1 - S11} |
| **TC-LG-S06** | `email = "pasien@medikahub.id"`, `pass = "Salah#123"`, password keliru | `WRONG_PASSWORD` | S1, S3, S5, S7, S9, S10, S12, S13 | {S1 - S13} |
| **TC-LG-S07** | `email = "pasien@medikahub.id"`, `pass = "Medika#2026"`, kredensial valid | `SUCCESS` | S1, S3, S5, S7, S9, S10, S12, S14 | {S1 - S14} |
| **Statements Covered After All Test Cases** | | | | **{S1 - S14}** |
| **Coverage Percentage** | | | | **14/14 x 100% = 100%** |

---

### 2. Fitur Register Pasien: `registerPatient()`
```javascript
function registerPatient(name, phone, email, pass, pass2, existingUsers = []) {
  let status = "";                                                                      // S1
  let message = "";                                                                     // S2

  if (!name || name.trim() === "") {                                                   // S3
    status = "INVALID_NAME";                                                          // S4
    message = "Nama lengkap wajib diisi.";                                           // S5
  } else if (!phone || !/^(\+62|62|0)8[0-9]{8,11}$/.test(phone.replace(/[\s\-]/g, ''))) { // S6
    status = "INVALID_PHONE";                                                         // S7
    message = "Format nomor telepon tidak valid.";                                   // S8
  } else if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {                   // S9
    status = "INVALID_EMAIL";                                                         // S10
    message = "Format email tidak valid.";                                           // S11
  } else if (!pass || pass.length < 8) {                                               // S12
    status = "INVALID_PASSWORD_LENGTH";                                               // S13
    message = "Password minimal 8 karakter.";                                        // S14
  } else if (!/[A-Z]/.test(pass) || !/[0-9]/.test(pass) || !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pass)) { // S15
    status = "INVALID_PASSWORD_COMPLEXITY";                                           // S16
    message = "Password harus mengandung huruf kapital, angka, dan simbol.";        // S17
  } else if (pass !== pass2) {                                                         // S18
    status = "PASSWORD_MISMATCH";                                                     // S19
    message = "Konfirmasi password tidak sama.";                                     // S20
  } else if (existingUsers.some(u => u.email.toLowerCase() === email.toLowerCase())) { // S21
    status = "DUPLICATE_EMAIL";                                                       // S22
    message = "Email sudah terdaftar. Gunakan email lain.";                          // S23
  } else {
    existingUsers.push({ name: name.trim(), phone: phone.trim(), email: email.toLowerCase(), pass }); // S24
    status = "SUCCESS";                                                               // S25
    message = "Pendaftaran berhasil! Akun telah dibuat.";                             // S26
  }

  return { status, message };                                                          // S27
}
```
**Function**: `registerPatient()`  
**File**: `src/registerPatient.js` (branch `testing`)  
**Target**: 100% Statement Coverage  
**Total Statement**: 27  

| ID Test | Input | Expected Output | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-RG-S01** | `name = ""` (kosong) | `INVALID_NAME` | S1 - S5, S27 | {S1 - S5, S27} |
| **TC-RG-S02** | `name = "Riska"`, `phone = "021999"` (salah format) | `INVALID_PHONE` | S1, S2, S3, S6 - S8, S27 | {..., S6 - S8} |
| **TC-RG-S03** | `phone = "081234567890"`, `email = "bukan-email"` | `INVALID_EMAIL` | S1, S2, S3, S6, S9 - S11, S27 | {..., S9 - S11} |
| **TC-RG-S04** | `email = "a@b.com"`, `pass = "Med#1"` (< 8 char) | `INVALID_PASSWORD_LENGTH` | S1, S2, S3, S6, S9, S12 - S14, S27 | {..., S12 - S14} |
| **TC-RG-S05** | `pass = "medikahub123"` (tanpa kapital & simbol) | `INVALID_PASSWORD_COMPLEXITY` | S1, S2, S3, S6, S9, S12, S15 - S17, S27 | {..., S15 - S17} |
| **TC-RG-S06** | `pass = "Medika#2026"`, `pass2 = "Salah#1"` | `PASSWORD_MISMATCH` | S1, S2, S3, S6, S9, S12, S15, S18 - S20, S27 | {..., S18 - S20} |
| **TC-RG-S07** | `email = "lama@medikahub.id"` (sudah terdaftar) | `DUPLICATE_EMAIL` | S1, S2, S3, S6, S9, S12, S15, S18, S21 - S23, S27 | {..., S21 - S23} |
| **TC-RG-S08** | Seluruh input valid, pendaftar baru | `SUCCESS` | S1, S2, S3, S6, S9, S12, S15, S18, S21, S24 - S27 | {..., S24 - S26} |
| **Statements Covered After All Test Cases** | | | | **{S1 - S27}** |
| **Coverage Percentage** | | | | **27/27 x 100% = 100%** |

---

### 3. Fitur Forgot Password: `requestPasswordReset()`
```javascript
function requestPasswordReset(email, users = [], newPass = null) {
  if (!email || email.trim() === '') {                                                // S1
    return { status: 'INVALID_EMAIL_EMPTY', message: 'Email pemulihan wajib diisi.' }; // S2
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {                             // S3
    return { status: 'INVALID_EMAIL_FORMAT', message: 'Format email tidak valid.' };   // S4
  }

  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());   // S5
  if (!user) {                                                                         // S6
    return { status: 'EMAIL_NOT_FOUND', message: 'Email tidak terdaftar...' };         // S7
  }

  if (newPass !== null) {                                                              // S8
    if (newPass.length < 8) {                                                          // S9
      return { status: 'INVALID_NEW_PASSWORD_LENGTH', message: 'Password min 8...' }; // S10
    }
    user.pass = newPass;                                                               // S11
    return { status: 'RESET_SUCCESS', message: 'Password Anda berhasil diperbarui.' }; // S12
  }

  return {                                                                             // S13
    status: 'OTP_SENT',
    message: 'Tautan reset dan kode OTP 6-digit telah dikirim ke email Anda.',
    otp: '123456'
  };
}
```
**Function**: `requestPasswordReset()`  
**File**: `src/forgotPassword.js` (branch `testing`)  
**Target**: 100% Statement Coverage  
**Total Statement**: 13  

| ID Test | Input | Expected Output | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-FP-S01** | `email = ""` (kosong) | `INVALID_EMAIL_EMPTY` | S1, S2 | {S1, S2} |
| **TC-FP-S02** | `email = "salah-format"` | `INVALID_EMAIL_FORMAT` | S1, S3, S4 | {S1 - S4} |
| **TC-FP-S03** | `email = "tidakada@medikahub.id"`, user tidak ada | `EMAIL_NOT_FOUND` | S1, S3, S5, S6, S7 | {S1 - S7} |
| **TC-FP-S04** | `email = "terdaftar@medikahub.id"`, `newPass = null` | `OTP_SENT` | S1, S3, S5, S6, S8, S13 | {S1 - S8, S13} |
| **TC-FP-S05** | `email = "terdaftar@medikahub.id"`, `newPass = "Pendek1"` (< 8 char) | `INVALID_NEW_PASSWORD_LENGTH` | S1, S3, S5, S6, S8, S9, S10 | {S1 - S10, S13} |
| **TC-FP-S06** | `email = "terdaftar@medikahub.id"`, `newPass = "SandiBaru#2027"` | `RESET_SUCCESS` | S1, S3, S5, S6, S8, S9, S11, S12 | {S1 - S13} |
| **Statements Covered After All Test Cases** | | | | **{S1 - S13}** |
| **Coverage Percentage** | | | | **13/13 x 100% = 100%** |

---

### 4. Fitur Pencarian & Filter Dokter: `filterDoctors()`
```javascript
function filterDoctors(doctors = [], filters = {}) {
  const { spec, kota, bpjs, sortBy } = filters;                                        // S1
  let result = [...doctors];                                                           // S2

  if (spec && spec.trim() !== '') {                                                    // S3
    result = result.filter(d => d.spec.toLowerCase() === spec.trim().toLowerCase());   // S4
  }

  if (kota && kota.trim() !== '') {                                                    // S5
    result = result.filter(d => d.kota.toLowerCase() === kota.trim().toLowerCase());   // S6
  }

  if (bpjs === true) {                                                                 // S7
    result = result.filter(d => d.bpjs === true);                                      // S8
  }

  if (sortBy) {                                                                        // S9
    if (sortBy.includes('Rating')) {                                                   // S10
      result.sort((a, b) => b.rating - a.rating);                                      // S11
    } else if (sortBy.includes('Ulasan')) {                                            // S12
      result.sort((a, b) => b.reviews - a.reviews);                                    // S13
    } else if (sortBy.includes('Nama') || sortBy.includes('A-Z')) {                    // S14
      result.sort((a, b) => a.name.localeCompare(b.name));                             // S15
    }
  }

  return { count: result.length, data: result };                                       // S16
}
```
**Function**: `filterDoctors()`  
**File**: `src/doctorService.js` (branch `testing`)  
**Target**: 100% Statement Coverage  
**Total Statement**: 16  

| ID Test | Input | Expected Output | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-FD-S01** | `filters = { spec: "Kardiologi" }` | 2 dokter ditemukan (spesialis Kardiologi) | S1, S2, S3, S4, S5, S7, S9, S16 | {S1 - S5, S7, S9, S16} |
| **TC-FD-S02** | `filters = { kota: "Surabaya", bpjs: true }` | 1 dokter ditemukan (Surabaya & BPJS) | S1, S2, S3, S5, S6, S7, S8, S9, S16 | {..., S6, S8} |
| **TC-FD-S03** | `filters = { sortBy: "Rating" }` | Urutan teratas dokter rating tertinggi | S1 - S3, S5, S7, S9, S10, S11, S16 | {..., S10, S11} |
| **TC-FD-S04** | `filters = { sortBy: "Ulasan" }` | Urutan teratas dokter ulasan terbanyak | S1 - S3, S5, S7, S9, S10, S12, S13, S16 | {..., S12, S13} |
| **TC-FD-S05** | `filters = { sortBy: "Nama (A-Z)" }` | Urutan dokter urut abjad nama | S1 - S3, S5, S7, S9, S10, S12, S14, S15, S16 | {..., S14, S15} |
| **Statements Covered After All Test Cases** | | | | **{S1 - S16}** |
| **Coverage Percentage** | | | | **16/16 x 100% = 100%** |

---

### 5. Fitur Eksplorasi & Filter Artikel: `filterArticles()`
```javascript
function filterArticles(articles = [], { category = '', query = '' } = {}) {
  let result = [...articles];                                                          // S1

  if (category && category.trim() !== '' && category.toLowerCase() !== 'semua') {      // S2
    result = result.filter(a => a.cat.toLowerCase() === category.trim().toLowerCase());// S3
  }

  if (query && query.trim() !== '') {                                                  // S4
    const q = query.trim().toLowerCase();                                              // S5
    result = result.filter(a =>                                                        // S6
      (a.title && a.title.toLowerCase().includes(q)) ||
      (a.cat && a.cat.toLowerCase().includes(q)) ||
      (a.preview && a.preview.toLowerCase().includes(q)) ||
      (Array.isArray(a.tags) && a.tags.some(t => t.toLowerCase().includes(q)))
    );
  }

  return { count: result.length, articles: result };                                   // S7
}
```
**Function**: `filterArticles()`  
**File**: `src/articleService.js` (branch `testing`)  
**Target**: 100% Statement Coverage  
**Total Statement**: 7  

| ID Test | Input | Expected Output | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-AR-S01** | `category = "Kardiologi"`, `query = ""` | 1 artikel kategori Kardiologi | S1, S2, S3, S4, S7 | {S1 - S4, S7} |
| **TC-AR-S02** | `category = ""`, `query = "imunisasi"` | 1 artikel memuat kata kunci imunisasi | S1, S2, S4, S5, S6, S7 | {S1 - S7} |
| **TC-AR-S03** | `category = "semua"`, `query = ""` | 3 artikel (seluruh artikel ditampilkan) | S1, S2, S4, S7 | {S1 - S7} |
| **Statements Covered After All Test Cases** | | | | **{S1 - S7}** |
| **Coverage Percentage** | | | | **7/7 x 100% = 100%** |

---

### 6. Fitur Pengajuan Tanya Forum: `submitForumQuestion()`
```javascript
function submitForumQuestion({ title, body, cat, user }, existingQuestions = []) {
  if (!title || title.trim() === '') {                                                // S1
    return { status: 'INVALID_TITLE', message: 'Judul pertanyaan wajib diisi.' };      // S2
  }
  if (!body || body.trim() === '') {                                                  // S3
    return { status: 'INVALID_BODY', message: 'Detail pertanyaan wajib diisi.' };      // S4
  }
  if (title.trim().length < 5) {                                                       // S5
    return { status: 'INVALID_TITLE_LENGTH', message: 'Judul minimal 5 karakter.' };   // S6
  }
  if (!cat || cat.trim() === '') {                                                    // S7
    return { status: 'INVALID_CATEGORY', message: 'Kategori spesialisasi wajib...' };  // S8
  }

  const newQuestion = {                                                               // S9
    id: Date.now(),
    title: title.trim(),
    body: body.trim(),
    cat: cat.trim(),
    user: user || 'Anonim',
    status: 'Menunggu',
    createdAt: new Date().toISOString()
  };

  existingQuestions.push(newQuestion);                                                // S10

  return {                                                                            // S11
    status: 'SUCCESS',
    message: 'Pertanyaan Anda berhasil diajukan ke forum dokter!',
    data: newQuestion
  };
}
```
**Function**: `submitForumQuestion()`  
**File**: `src/forumService.js` (branch `testing`)  
**Target**: 100% Statement Coverage  
**Total Statement**: 11  

| ID Test | Input | Expected Output | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-FQ-S01** | `title = ""` (kosong) | `INVALID_TITLE` | S1, S2 | {S1, S2} |
| **TC-FQ-S02** | `title = "Nyeri Dada"`, `body = ""` (kosong) | `INVALID_BODY` | S1, S3, S4 | {S1 - S4} |
| **TC-FQ-S03** | `title = "Flu"` (< 5 karakter), `body = "Demam tinggi"` | `INVALID_TITLE_LENGTH` | S1, S3, S5, S6 | {S1 - S6} |
| **TC-FQ-S04** | `title = "Pusing Berputar"`, `body = "Sudah 3 hari"`, `cat = ""` | `INVALID_CATEGORY` | S1, S3, S5, S7, S8 | {S1 - S8} |
| **TC-FQ-S05** | Seluruh data lengkap & valid | `SUCCESS`, status "Menunggu" | S1, S3, S5, S7, S9, S10, S11 | {S1 - S11} |
| **Statements Covered After All Test Cases** | | | | **{S1 - S11}** |
| **Coverage Percentage** | | | | **11/11 x 100% = 100%** |

---

### 7. Fitur Pendaftaran Agenda Webinar: `registerWebinar()`
```javascript
function registerWebinar(webinarId, { nama, email, hp }, webinars = [], registeredList = []) {
  if (!nama || nama.trim() === '') {                                                  // S1
    return { status: 'INVALID_NAME', message: 'Nama lengkap wajib diisi.' };           // S2
  }
  if (!email || email.trim() === '') {                                                // S3
    return { status: 'INVALID_EMAIL_EMPTY', message: 'Email wajib diisi.' };           // S4
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {                             // S5
    return { status: 'INVALID_EMAIL_FORMAT', message: 'Format email tidak valid.' };   // S6
  }
  if (hp && !/^[0-9+\-\s]{9,15}$/.test(hp.trim())) {                                  // S7
    return { status: 'INVALID_PHONE_FORMAT', message: 'Format nomor HP tidak valid.' };// S8
  }

  const webinar = webinars.find(w => w.id === webinarId);                             // S9
  if (!webinar) {                                                                     // S10
    return { status: 'WEBINAR_NOT_FOUND', message: 'Agenda webinar tidak ditemukan.' };// S11
  }

  if (webinar.daftar >= webinar.quota) {                                              // S12
    return { status: 'QUOTA_FULL', message: 'Maaf, kuota peserta webinar habis.' };    // S13
  }

  const isDuplicate = registeredList.some(r => r.webinarId === webinarId && r.email.toLowerCase() === email.trim().toLowerCase()); // S14
  if (isDuplicate) {                                                                  // S15
    return { status: 'DUPLICATE_REGISTRATION', message: 'Email telah terdaftar...' };  // S16
  }

  const newReg = {                                                                    // S17
    webinarId, nama: nama.trim(), email: email.trim().toLowerCase(),
    hp: hp ? hp.trim() : '', registeredAt: new Date().toISOString()
  };

  registeredList.push(newReg);                                                        // S18
  webinar.daftar += 1;                                                                // S19

  return { status: 'SUCCESS', message: 'Pendaftaran webinar berhasil!', registration: newReg }; // S20
}
```
**Function**: `registerWebinar()`  
**File**: `src/webinarService.js` (branch `testing`)  
**Target**: 100% Statement Coverage  
**Total Statement**: 20  

| ID Test | Input | Expected Output | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-WN-S01** | `nama = ""` (kosong) | `INVALID_NAME` | S1, S2 | {S1, S2} |
| **TC-WN-S02** | `nama = "Riska"`, `email = ""` (kosong) | `INVALID_EMAIL_EMPTY` | S1, S3, S4 | {S1 - S4} |
| **TC-WN-S03** | `email = "bukan-email"` | `INVALID_EMAIL_FORMAT` | S1, S3, S5, S6 | {S1 - S6} |
| **TC-WN-S04** | `hp = "abc123"` (bukan format telepon) | `INVALID_PHONE_FORMAT` | S1, S3, S5, S7, S8 | {S1 - S8} |
| **TC-WN-S05** | `webinarId = "id-salah"` | `WEBINAR_NOT_FOUND` | S1, S3, S5, S7, S9, S10, S11 | {S1 - S11} |
| **TC-WN-S06** | Webinar dengan kuota penuh (`daftar = quota = 30`) | `QUOTA_FULL` | S1, S3, S5, S7, S9, S10, S12, S13 | {S1 - S13} |
| **TC-WN-S07** | Email yang sama telah mendaftar di webinar ini | `DUPLICATE_REGISTRATION` | S1, S3, S5, S7, S9, S10, S12, S14, S15, S16 | {S1 - S16} |
| **TC-WN-S08** | Input valid & kuota masih tersedia | `SUCCESS`, kuota terisi bertambah 1 | S1, S3, S5, S7, S9, S10, S12, S14, S17 - S20 | {S1 - S20} |
| **Statements Covered After All Test Cases** | | | | **{S1 - S20}** |
| **Coverage Percentage** | | | | **20/20 x 100% = 100%** |

---

### 8. Fitur Modal Detail & Jadwal Dokter: `getDoctorDetail()`
```javascript
function getDoctorDetail(doctorId, doctorsList = []) {
  if (!doctorId || doctorId.trim() === '') {                                          // S1
    return { status: 'INVALID_ID', message: 'ID Dokter tidak valid.' };                // S2
  }

  const doctor = doctorsList.find(d => d.id.toLowerCase() === doctorId.trim().toLowerCase()); // S3
  if (!doctor) {                                                                      // S4
    return { status: 'DOCTOR_NOT_FOUND', message: 'Data dokter tidak ditemukan.' };   // S5
  }

  const hasValidSTR = Boolean(doctor.str && doctor.str.startsWith('STR-'));           // S6
  const hasValidSIP = Boolean(doctor.sip && doctor.sip.startsWith('SIP-'));           // S7

  return {                                                                            // S8
    status: 'SUCCESS',
    doctor: {
      id: doctor.id, name: doctor.name, spec: doctor.spec, hospital: doctor.hospital,
      kota: doctor.kota, rating: doctor.rating, reviews: doctor.reviews, bpjs: doctor.bpjs,
      str: doctor.str, sip: doctor.sip, isVerifiedIDI: hasValidSTR && hasValidSIP,
      scheduleCount: Array.isArray(doctor.schedule) ? doctor.schedule.length : 0,
      schedule: doctor.schedule || [], bio: doctor.bio || ''
    }
  };
}
```
**Function**: `getDoctorDetail()`  
**File**: `src/doctorDetailService.js` (branch `testing`)  
**Target**: 100% Statement Coverage  
**Total Statement**: 8  

| ID Test | Input | Expected Output | Covered Statements | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-MD-S01** | `doctorId = ""` (kosong) | `INVALID_ID` | S1, S2 | {S1, S2} |
| **TC-MD-S02** | `doctorId = "id-tidak-ada"` | `DOCTOR_NOT_FOUND` | S1, S3, S4, S5 | {S1 - S5} |
| **TC-MD-S03** | `doctorId = "doc-af"`, dokter valid | `SUCCESS`, rincian profil STR/SIP terverifikasi | S1, S3, S4, S6, S7, S8 | {S1 - S8} |
| **Statements Covered After All Test Cases** | | | | **{S1 - S8}** |
| **Coverage Percentage** | | | | **8/8 x 100% = 100%** |

---

## Branch Coverage

### 1. Fitur Login Pasien: `loginPatient()`
```javascript
  if (!email && !pass) {                                                                 // D1: B1 (True), B2 (False)
  if (!email) {                                                                          // D2: B3 (True), B4 (False)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {                                       // D3: B5 (True), B6 (False)
  if (!pass) {                                                                           // D4: B7 (True), B8 (False)
  if (!user) {                                                                           // D5: B9 (True), B10 (False)
  if (user.pass !== pass) {                                                              // D6: B11 (True), B12 (False)
```
**Function**: `loginPatient()` | **Target**: 100% Branch Coverage | **Total Branch**: 12

| ID Test | Input | Expected Output | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-LG-B01** | `email = ""`, `pass = ""` | `INVALID_EMPTY` | B1 | {B1} |
| **TC-LG-B02** | `email = ""`, `pass = "Medika#2026"` | `INVALID_EMAIL_EMPTY` | B2, B3 | {B1, B2, B3} |
| **TC-LG-B03** | `email = "bukan-email"`, `pass = "Medika#2026"` | `INVALID_EMAIL_FORMAT` | B2, B4, B5 | {B1 - B5} |
| **TC-LG-B04** | `email = "pasien@medikahub.id"`, `pass = ""` | `INVALID_PASSWORD_EMPTY` | B2, B4, B6, B7 | {B1 - B7} |
| **TC-LG-B05** | `email = "tidakada@medikahub.id"`, `pass = "Medika#2026"` | `USER_NOT_FOUND` | B2, B4, B6, B8, B9 | {B1 - B9} |
| **TC-LG-B06** | `email = "pasien@medikahub.id"`, `pass = "Salah#123"` | `WRONG_PASSWORD` | B2, B4, B6, B8, B10, B11 | {B1 - B11} |
| **TC-LG-B07** | `email = "pasien@medikahub.id"`, `pass = "Medika#2026"` | `SUCCESS` | B2, B4, B6, B8, B10, B12 | {B1 - B12} |
| **Branches Covered After All Test Cases** | | | | **{B1 - B12}** |
| **Coverage Percentage** | | | | **12/12 x 100% = 100%** |
*Titik keputusan: D1 = (!email && !pass); D2 = (!email); D3 = regex email; D4 = (!pass); D5 = (!user); D6 = (user.pass !== pass). Masing-masing menghasilkan cabang True dan False.*

---

### 2. Fitur Register Pasien: `registerPatient()`
```javascript
  if (!name || name.trim() === "")                                                       // D1: B1 (True), B2 (False)
  else if (!phone || !isPhone(phone))                                                    // D2: B3 (True), B4 (False)
  else if (!email || !isEmail(email))                                                    // D3: B5 (True), B6 (False)
  else if (!pass || pass.length < 8)                                                    // D4: B7 (True), B8 (False)
  else if (!hasUpper || !hasNum || !hasSymbol)                                           // D5: B9 (True), B10 (False)
  else if (pass !== pass2)                                                               // D6: B11 (True), B12 (False)
  else if (existingUsers.some(...))                                                      // D7: B13 (True), B14 (False)
```
**Function**: `registerPatient()` | **Target**: 100% Branch Coverage | **Total Branch**: 14

| ID Test | Input | Expected Output | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-RG-B01** | `name = ""` | `INVALID_NAME` | B1 | {B1} |
| **TC-RG-B02** | `phone = "021999"` | `INVALID_PHONE` | B2, B3 | {B1 - B3} |
| **TC-RG-B03** | `email = "bukan-email"` | `INVALID_EMAIL` | B2, B4, B5 | {B1 - B5} |
| **TC-RG-B04** | `pass = "Med#1"` (< 8 char) | `INVALID_PASSWORD_LENGTH` | B2, B4, B6, B7 | {B1 - B7} |
| **TC-RG-B05** | `pass = "medikahub123"` | `INVALID_PASSWORD_COMPLEXITY` | B2, B4, B6, B8, B9 | {B1 - B9} |
| **TC-RG-B06** | `pass !== pass2` | `PASSWORD_MISMATCH` | B2, B4, B6, B8, B10, B11 | {B1 - B11} |
| **TC-RG-B07** | `email` duplikat di sistem | `DUPLICATE_EMAIL` | B2, B4, B6, B8, B10, B12, B13 | {B1 - B13} |
| **TC-RG-B08** | Seluruh data valid | `SUCCESS` | B2, B4, B6, B8, B10, B12, B14 | {B1 - B14} |
| **Branches Covered After All Test Cases** | | | | **{B1 - B14}** |
| **Coverage Percentage** | | | | **14/14 x 100% = 100%** |
*Titik keputusan: D1 s.d D7 mewakili 7 validasi bertingkat if-else-if. Seluruh 14 cabang True dan False berhasil dieksekusi 100%.*

---

### 3. Fitur Forgot Password: `requestPasswordReset()`
```javascript
  if (!email || email.trim() === '')                                                     // D1: B1 (True), B2 (False)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))                                  // D2: B3 (True), B4 (False)
  if (!user)                                                                             // D3: B5 (True), B6 (False)
  if (newPass !== null)                                                                  // D4: B7 (True), B8 (False)
  if (newPass.length < 8)                                                                // D5: B9 (True), B10 (False)
```
**Function**: `requestPasswordReset()` | **Target**: 100% Branch Coverage | **Total Branch**: 10

| ID Test | Input | Expected Output | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-FP-B01** | `email = ""` | `INVALID_EMAIL_EMPTY` | B1 | {B1} |
| **TC-FP-B02** | `email = "salah"` | `INVALID_EMAIL_FORMAT` | B2, B3 | {B1 - B3} |
| **TC-FP-B03** | `email = "tidakada@medikahub.id"` | `EMAIL_NOT_FOUND` | B2, B4, B5 | {B1 - B5} |
| **TC-FP-B04** | `newPass = null` | `OTP_SENT` | B2, B4, B6, B8 | {B1 - B6, B8} |
| **TC-FP-B05** | `newPass = "Pendek1"` | `INVALID_NEW_PASSWORD_LENGTH` | B2, B4, B6, B7, B9 | {B1 - B9} |
| **TC-FP-B06** | `newPass = "SandiBaru#2027"` | `RESET_SUCCESS` | B2, B4, B6, B7, B10 | {B1 - B10} |
| **Branches Covered After All Test Cases** | | | | **{B1 - B10}** |
| **Coverage Percentage** | | | | **10/10 x 100% = 100%** |

---

### 4. Fitur Pencarian & Filter Dokter: `filterDoctors()`
```javascript
  if (spec && spec.trim() !== '')                                                        // D1: B1 (True), B2 (False)
  if (kota && kota.trim() !== '')                                                        // D2: B3 (True), B4 (False)
  if (bpjs === true)                                                                     // D3: B5 (True), B6 (False)
  if (sortBy)                                                                            // D4: B7 (True), B8 (False)
  if (sortBy.includes('Rating'))                                                         // D5: B9 (True), B10 (False)
  else if (sortBy.includes('Ulasan'))                                                    // D6: B11 (True), B12 (False)
  else if (sortBy.includes('Nama') || sortBy.includes('A-Z'))                           // D7: B13 (True), B14 (False)
```
**Function**: `filterDoctors()` | **Target**: 100% Branch Coverage | **Total Branch**: 14

| ID Test | Input | Expected Output | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-FD-B01** | `spec = "Kardiologi"`, tanpa filter lain | Filter spesialisasi aktif | B1, B4, B6, B8 | {B1, B4, B6, B8} |
| **TC-FD-B02** | `kota = "Surabaya"`, `bpjs = true` | Filter kota dan BPJS aktif | B2, B3, B5, B8 | {B1 - B6, B8} |
| **TC-FD-B03** | `sortBy = "Rating"` | Sort Rating | B2, B4, B6, B7, B9 | {B1 - B9} |
| **TC-FD-B04** | `sortBy = "Ulasan"` | Sort Ulasan | B2, B4, B6, B7, B10, B11 | {B1 - B11} |
| **TC-FD-B05** | `sortBy = "Nama (A-Z)"` | Sort Abjad | B2, B4, B6, B7, B10, B12, B13 | {B1 - B13} |
| **Branches Covered After All Test Cases** | | | | **{B1 - B13}** |
| **Coverage Percentage** | | | | **13/14 x 100% = 92.9%** |
*B14 merupakan fallback default sort bila parameter sort tidak dikenal; pada sistem nyata opsi sort dikontrol lewat dropdown.*

---

### 5. Fitur Eksplorasi & Filter Artikel: `filterArticles()`
```javascript
  if (category && category.trim() !== '' && category.toLowerCase() !== 'semua')          // D1: B1 (True), B2 (False)
  if (query && query.trim() !== '')                                                      // D2: B3 (True), B4 (False)
```
**Function**: `filterArticles()` | **Target**: 100% Branch Coverage | **Total Branch**: 4

| ID Test | Input | Expected Output | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-AR-B01** | `category = "Kardiologi"`, `query = ""` | Filter kategori aktif | B1, B4 | {B1, B4} |
| **TC-AR-B02** | `category = ""`, `query = "imunisasi"` | Filter query aktif | B2, B3 | {B1 - B4} |
| **TC-AR-B03** | `category = "semua"`, `query = ""` | Seluruh artikel | B2, B4 | {B1 - B4} |
| **Branches Covered After All Test Cases** | | | | **{B1 - B4}** |
| **Coverage Percentage** | | | | **4/4 x 100% = 100%** |

---

### 6. Fitur Pengajuan Tanya Forum: `submitForumQuestion()`
```javascript
  if (!title || title.trim() === '')                                                     // D1: B1 (True), B2 (False)
  if (!body || body.trim() === '')                                                       // D2: B3 (True), B4 (False)
  if (title.trim().length < 5)                                                           // D3: B5 (True), B6 (False)
  if (!cat || cat.trim() === '')                                                         // D4: B7 (True), B8 (False)
```
**Function**: `submitForumQuestion()` | **Target**: 100% Branch Coverage | **Total Branch**: 8

| ID Test | Input | Expected Output | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-FQ-B01** | `title = ""` | `INVALID_TITLE` | B1 | {B1} |
| **TC-FQ-B02** | `title = "Nyeri"`, `body = ""` | `INVALID_BODY` | B2, B3 | {B1 - B3} |
| **TC-FQ-B03** | `title = "Flu"`, `body = "Demam"` | `INVALID_TITLE_LENGTH` | B2, B4, B5 | {B1 - B5} |
| **TC-FQ-B04** | `title = "Pusing Berat"`, `cat = ""` | `INVALID_CATEGORY` | B2, B4, B6, B7 | {B1 - B7} |
| **TC-FQ-B05** | Input lengkap valid | `SUCCESS` | B2, B4, B6, B8 | {B1 - B8} |
| **Branches Covered After All Test Cases** | | | | **{B1 - B8}** |
| **Coverage Percentage** | | | | **8/8 x 100% = 100%** |

---

### 7. Fitur Pendaftaran Webinar: `registerWebinar()`
```javascript
  if (!nama || nama.trim() === '')                                                       // D1: B1 (True), B2 (False)
  if (!email || email.trim() === '')                                                     // D2: B3 (True), B4 (False)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))                                  // D3: B5 (True), B6 (False)
  if (hp && !/^[0-9+\-\s]{9,15}$/.test(hp.trim()))                                      // D4: B7 (True), B8 (False)
  if (!webinar)                                                                          // D5: B9 (True), B10 (False)
  if (webinar.daftar >= webinar.quota)                                                   // D6: B11 (True), B12 (False)
  if (isDuplicate)                                                                       // D7: B13 (True), B14 (False)
```
**Function**: `registerWebinar()` | **Target**: 100% Branch Coverage | **Total Branch**: 14

| ID Test | Input | Expected Output | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-WN-B01** | `nama = ""` | `INVALID_NAME` | B1 | {B1} |
| **TC-WN-B02** | `email = ""` | `INVALID_EMAIL_EMPTY` | B2, B3 | {B1 - B3} |
| **TC-WN-B03** | `email = "bukan"` | `INVALID_EMAIL_FORMAT` | B2, B4, B5 | {B1 - B5} |
| **TC-WN-B04** | `hp = "abc"` | `INVALID_PHONE_FORMAT` | B2, B4, B6, B7 | {B1 - B7} |
| **TC-WN-B05** | `webinarId` salah | `WEBINAR_NOT_FOUND` | B2, B4, B6, B8, B9 | {B1 - B9} |
| **TC-WN-B06** | Kuota penuh | `QUOTA_FULL` | B2, B4, B6, B8, B10, B11 | {B1 - B11} |
| **TC-WN-B07** | Email duplikat | `DUPLICATE_REGISTRATION` | B2, B4, B6, B8, B10, B12, B13 | {B1 - B13} |
| **TC-WN-B08** | Input valid | `SUCCESS` | B2, B4, B6, B8, B10, B12, B14 | {B1 - B14} |
| **Branches Covered After All Test Cases** | | | | **{B1 - B14}** |
| **Coverage Percentage** | | | | **14/14 x 100% = 100%** |

---

### 8. Fitur Modal Detail & Jadwal Dokter: `getDoctorDetail()`
```javascript
  if (!doctorId || doctorId.trim() === '')                                               // D1: B1 (True), B2 (False)
  if (!doctor)                                                                           // D2: B3 (True), B4 (False)
  doctor.str && doctor.str.startsWith('STR-')                                            // D3: B5 (True), B6 (False)
  doctor.sip && doctor.sip.startsWith('SIP-')                                            // D4: B7 (True), B8 (False)
```
**Function**: `getDoctorDetail()` | **Target**: 100% Branch Coverage | **Total Branch**: 8

| ID Test | Input | Expected Output | Covered Branches | Cumulative Coverage |
| :---: | :--- | :--- | :---: | :---: |
| **TC-MD-B01** | `doctorId = ""` | `INVALID_ID` | B1 | {B1} |
| **TC-MD-B02** | `doctorId = "id-tidak-ada"` | `DOCTOR_NOT_FOUND` | B2, B3 | {B1 - B3} |
| **TC-MD-B03** | `doctorId = "doc-af"`, STR/SIP valid | `SUCCESS`, verified = true | B2, B4, B5, B7 | {B1 - B5, B7} |
| **Branches Covered After All Test Cases** | | | | **{B1 - B5, B7}** |
| **Coverage Percentage** | | | | **6/8 x 100% = 75.0%** |
*B6 dan B8 adalah cabang defensif ketika data profil dokter tidak memiliki prefix STR-/SIP- baku.*

---

## Practicum: Unit/Integration Testing
*Customized for MedikaHub project.*

Pada aplikasi MedikaHub, fungsi antarmuka asli pada `index.html` terikat langsung pada manipulasi elemen DOM browser (`document.getElementById`). Agar pengujian unit dapat dilakukan secara independen, deterministik, dan dapat dieksekusi dalam hitungan milidetik (*headless execution*), unit logika bisnis diekstrak ke dalam modul JavaScript mandiri pada folder `src/`. Pengujian unit ditulis menggunakan runner pengujian JavaScript bawaan Node.js (`node:test` dan `node:assert/strict`) dengan arsitektur **Arrange-Act-Assert (AAA)**. Seluruh pengujian berada dalam satu repositori commit di branch `testing`.

---

### Fitur 1: Autentikasi / Login Pasien (`loginPatient`)
| Judul | Fitur/Fungsi: Login Pasien (`FS-001: loginPatient`) |
| :--- | :--- |
| **Testing** | ```javascript<br>// File: tests/allFeatures.test.js<br>test('TC-LG-S07: Berhasil login dengan kredensial valid', () => {<br>  // Arrange<br>  const email = 'pasien@medikahub.id';<br>  const pass = 'Medika#2026';<br>  const users = [{ email: 'pasien@medikahub.id', pass: 'Medika#2026', name: 'Riska Deva' }];<br><br>  // Act<br>  const res = loginPatient(email, pass, users);<br><br>  // Assert<br>  assert.strictEqual(res.status, 'SUCCESS');<br>  assert.strictEqual(res.user.name, 'Riska Deva');<br>});<br>``` |
| **Description** | Unit test memverifikasi logika autentikasi login pasien dengan pola Arrange-Act-Assert (AAA). Menguji 7 kasus uji: email/password kosong, email kosong saja, format regex email salah, password kosong, akun tidak terdaftar, password salah, dan kredensial valid. |
| **Result** | Seluruh 7 pengujian lolos: **7 passed (100%)**, durasi: **9.81 ms**. |
| **Commit Link** | `https://github.com/riskadeva/MedikaHub/commit/6f89c95191d4e41b22e1e0758fb1737e3d12643a` |

---

### Fitur 2: Pendaftaran Akun Pasien Baru (`registerPatient`)
| Judul | Fitur/Fungsi: Register Pasien Baru (`FS-002: registerPatient`) |
| :--- | :--- |
| **Testing** | ```javascript<br>// File: tests/registerPatient.test.js<br>test('TC-SC-08 / TC-BC-08: Seluruh input valid berhasil mendaftar (SUCCESS)', () => {<br>  // Arrange<br>  const name = 'Riska Deva', phone = '081234567890', email = 'pasien.baru@medikahub.id';<br>  const pass = 'Medika#2026', pass2 = 'Medika#2026', users = [];<br><br>  // Act<br>  const res = registerPatient(name, phone, email, pass, pass2, users);<br><br>  // Assert<br>  assert.strictEqual(res.status, 'SUCCESS');<br>  assert.strictEqual(users.length, 1);<br>});<br>``` |
| **Description** | Unit test White-box komprehensif menguji seluruh jalur percabangan pendaftaran akun baru: validasi nama lengkap, regex nomor HP seluler Indonesia, regex email, panjang password $\ge 8$, kompleksitas sandi kapital/angka/simbol, konfirmasi sandi, pencegahan duplikasi email, dan penambahan data pasien baru. |
| **Result** | Seluruh 8 pengujian White-box lolos: **8 passed (100%)**, durasi: **15.23 ms**. Statement Coverage: **100% (27/27)**, Branch Coverage: **100% (14/14)**. |
| **Commit Link** | `https://github.com/riskadeva/MedikaHub/commit/6f89c95191d4e41b22e1e0758fb1737e3d12643a` |

---

### Fitur 3: Lupa Password & Reset Sandi (`requestPasswordReset`)
| Judul | Fitur/Fungsi: Forgot Password & Reset (`FS-003: requestPasswordReset`) |
| :--- | :--- |
| **Testing** | ```javascript<br>// File: tests/allFeatures.test.js<br>test('TC-FP-S06: Berhasil mereset sandi baru minimal 8 karakter', () => {<br>  // Arrange<br>  const email = 'terdaftar@medikahub.id';<br>  const users = [{ email: 'terdaftar@medikahub.id', pass: 'Lama#2026' }];<br>  const newPass = 'SandiBaru#2027';<br><br>  // Act<br>  const res = requestPasswordReset(email, users, newPass);<br><br>  // Assert<br>  assert.strictEqual(res.status, 'RESET_SUCCESS');<br>  assert.strictEqual(users[0].pass, 'SandiBaru#2027');<br>});<br>``` |
| **Description** | Pengujian unit untuk pemulihan akun melalui verifikasi email terdaftar, pembangkitan kode OTP 6-digit simulasi, penolakan password baru $< 8$ karakter, serta pembaruan sandi baru ke objek pengguna. |
| **Result** | Seluruh 6 pengujian lolos: **6 passed (100%)**, durasi: **8.16 ms**. |
| **Commit Link** | `https://github.com/riskadeva/MedikaHub/commit/6f89c95191d4e41b22e1e0758fb1737e3d12643a` |

---

### Fitur 4: Pencarian & Filter Dokter (`filterDoctors`)
| Judul | Fitur/Fungsi: Filter & Sort Dokter (`FS-004: filterDoctors`) |
| :--- | :--- |
| **Testing** | ```javascript<br>// File: tests/allFeatures.test.js<br>test('TC-FD-S02: Memfilter dokter BPJS di kota Surabaya', () => {<br>  // Arrange<br>  const filters = { kota: 'Surabaya', bpjs: true };<br><br>  // Act<br>  const res = filterDoctors(dummyDoctors, filters);<br><br>  // Assert<br>  assert.strictEqual(res.count, 1);<br>  assert.strictEqual(res.data[0].id, 'd3');<br>});<br>``` |
| **Description** | Pengujian algoritma penelusuran dokter berdasarkan spesialisasi medis (Kardiologi, Pediatri), filter lokasi domisili kota, kepesertaan BPJS Kesehatan, serta fungsionalitas pengurutan (*sorting*) berdasarkan Rating tertinggi, Ulasan terbanyak, dan abjad Nama (A-Z). |
| **Result** | Seluruh 5 pengujian lolos: **5 passed (100%)**, durasi: **35.50 ms**. |
| **Commit Link** | `https://github.com/riskadeva/MedikaHub/commit/6f89c95191d4e41b22e1e0758fb1737e3d12643a` |

---

### Fitur 5: Eksplorasi & Filter Info Penyakit / Artikel (`filterArticles`)
| Judul | Fitur/Fungsi: Eksplorasi Artikel Medis (`FS-005: filterArticles`) |
| :--- | :--- |
| **Testing** | ```javascript<br>// File: tests/allFeatures.test.js<br>test('TC-AR-S02: Mencari artikel berdasarkan kata kunci query pencarian', () => {<br>  // Arrange<br>  const filterParams = { query: 'imunisasi' };<br><br>  // Act<br>  const res = filterArticles(dummyArticles, filterParams);<br><br>  // Assert<br>  assert.strictEqual(res.count, 1);<br>  assert.strictEqual(res.articles[0].title, 'Panduan Imunisasi Balita');<br>});<br>``` |
| **Description** | Pengujian fungsi filter artikel edukasi kesehatan berdasarkan kategori penyakit, pencarian teks bebas (*full-text query*) pada judul, kategori, preview, dan array tags, serta pengujian opsi filter kategori "semua". |
| **Result** | Seluruh 3 pengujian lolos: **3 passed (100%)**, durasi: **3.89 ms**. |
| **Commit Link** | `https://github.com/riskadeva/MedikaHub/commit/6f89c95191d4e41b22e1e0758fb1737e3d12643a` |

---

### Fitur 6: Pengajuan Pertanyaan Forum Diskusi (`submitForumQuestion`)
| Judul | Fitur/Fungsi: Tanya Dokter Forum (`FS-006: submitForumQuestion`) |
| :--- | :--- |
| **Testing** | ```javascript<br>// File: tests/allFeatures.test.js<br>test('TC-FQ-S05: Berhasil mengajukan pertanyaan dengan status awal Menunggu', () => {<br>  // Arrange<br>  const question = { title: 'Nyeri Dada Kiri', body: 'Sudah 2 hari terasa nyeri...', cat: 'Kardiologi', user: 'Riska Deva' };<br>  const list = [];<br><br>  // Act<br>  const res = submitForumQuestion(question, list);<br><br>  // Assert<br>  assert.strictEqual(res.status, 'SUCCESS');<br>  assert.strictEqual(list[0].status, 'Menunggu');<br>});<br>``` |
| **Description** | Pengujian alur pembuatan pertanyaan publik ke forum dokter: validasi judul kosong, isi kosong, batas minimal judul 5 karakter, kategori wajib dipilih, dan pembuatan data pertanyaan dengan status default "Menunggu". |
| **Result** | Seluruh 5 pengujian lolos: **5 passed (100%)**, durasi: **14.28 ms**. |
| **Commit Link** | `https://github.com/riskadeva/MedikaHub/commit/6f89c95191d4e41b22e1e0758fb1737e3d12643a` |

---

### Fitur 7: Pendaftaran Agenda & Webinar Kesehatan (`registerWebinar`)
| Judul | Fitur/Fungsi: Pendaftaran Webinar (`FS-007: registerWebinar`) |
| :--- | :--- |
| **Testing** | ```javascript<br>// File: tests/allFeatures.test.js<br>test('TC-WN-S08: Berhasil mendaftar saat kuota tersedia dan menambah counter peserta', () => {<br>  // Arrange<br>  const reg = { nama: 'Riska Deva', email: 'riska.baru@medikahub.id', hp: '081234567890' };<br>  const webList = [{ id: 'w1', judul: 'Webinar Jantung', quota: 50, daftar: 10 }];<br><br>  // Act<br>  const res = registerWebinar('w1', reg, webList, []);<br><br>  // Assert<br>  assert.strictEqual(res.status, 'SUCCESS');<br>  assert.strictEqual(webList[0].daftar, 11);<br>});<br>``` |
| **Description** | Pengujian pendaftaran partisipasi webinar: validasi nama lengkap, email wajib, regex email, regex format ponsel, id webinar tidak ditemukan, penolakan kuota penuh, pencegahan email ganda (duplikat), dan penambahan jumlah pendaftar saat registrasi berhasil. |
| **Result** | Seluruh 8 pengujian lolos: **8 passed (100%)**, durasi: **18.72 ms**. |
| **Commit Link** | `https://github.com/riskadeva/MedikaHub/commit/6f89c95191d4e41b22e1e0758fb1737e3d12643a` |

---

### Fitur 8: Modal Detail & Jadwal Dokter (`getDoctorDetail`)
| Judul | Fitur/Fungsi: Modal Detail Dokter (`FS-008: getDoctorDetail`) |
| :--- | :--- |
| **Testing** | ```javascript<br>// File: tests/allFeatures.test.js<br>test('TC-MD-S03: Berhasil mengambil modal detail lengkap dengan verifikasi STR/SIP IDI dan jadwal', () => {<br>  // Arrange<br>  const doctorId = 'doc-af';<br><br>  // Act<br>  const res = getDoctorDetail(doctorId, doctorsList);<br><br>  // Assert<br>  assert.strictEqual(res.status, 'SUCCESS');<br>  assert.strictEqual(res.doctor.name, 'dr. Riska Nurhayati Deva, Sp.JP');<br>  assert.strictEqual(res.doctor.isVerifiedIDI, true);<br>});<br>``` |
| **Description** | Pengujian pengambilan data rincian profil dokter untuk modal dialog: pengecekan id dokter kosong, id dokter tidak ditemukan (404), serta parsing atribut profil (verifikasi lisensi STR & SIP IDI dan daftar jadwal praktik). |
| **Result** | Seluruh 3 pengujian lolos: **3 passed (100%)**, durasi: **5.11 ms**. |
| **Commit Link** | `https://github.com/riskadeva/MedikaHub/commit/6f89c95191d4e41b22e1e0758fb1737e3d12643a` |

---

## TEST DOUBLE IMPLEMENTATION
*Implement at least two different types of Test Double.*

| Test Double | Type | Purpose | Reason for Selection |
| :---: | :---: | :--- | :--- |
| **Test Double 1** | **Fake** | Menggantikan dependensi penyimpanan pengguna fisik (`UserRepository`) dengan implementasi ringan array dalam memori (`FakeUserRepository`). | Fitur pendaftaran akun membutuhkan penyimpanan dan pengecekan pengguna terdaftar (`existingUsers.some()`). Penggunaan *Fake* menyediakan fungsi operasional nyata (`save()`, `findByEmail()`, `getAll()`) tanpa bergantung pada `localStorage` browser atau database SQL, sehingga uji berjalan mandiri dan bebas polusi data. |
| **Test Double 2** | **Mock** | Memverifikasi interaksi perilaku (*behavior verification*) bahwa layanan pengiriman notifikasi selamat datang (`NotificationService.sendWelcome`) dipanggil tepat 1 kali dengan parameter pendaftar yang benar. | Memastikan bahwa ketika akun berhasil dibuat, penguji tidak hanya memeriksa kembalian status `SUCCESS`, melainkan memastikan secara mutlak bahwa fungsi notifikasi dipanggil dengan alamat email dan nama pendaftar yang sesuai (`toHaveBeenCalledWith`). |
| **Test Double 3** | **Spy** | Memonitor dan mencatat riwayat pemanggilan metode pada instans layanan asli tanpa mengubah logikanya. | Digunakan saat ingin mengamati perilaku modul asli secara non-intrusif pada integrasi sistem, merekam frekuensi pemanggilan dan memverifikasi objek keluaran aslinya. |
| **Test Double 4** | **Stub** | Memberikan nilai balikan terdefinisi tetap (*hardcoded response*) untuk validator email eksternal (`emailValidatorStub.isValid() => false`). | Mensimulasikan kegagalan validasi dari layanan filter blacklist pihak ketiga secara deterministik tanpa perlu terhubung ke jaringan internet. |
| **Test Double 5** | **Dummy** | Mengisi argumen parameter pencatatan audit (`auditLogger = {}`) yang wajib ada pada konstruktor layanan. | Memenuhi tanda tangan konstruktor yang mewajibkan dependensi logger tanpa pernah mengeksekusi metodenya selama pengujian registrasi. |

### Notes:
> **Briefly explain why each Test Double was selected and how it helps isolate the unit under test:**  
> Penggunaan **Fake** dan **Mock** dipilih sebagai dua tipe Test Double primer: **Fake** membebaskan logika pendaftaran dan autentikasi dari dependensi `localStorage` browser yang rentan tercemar sisa state pengujian sebelumnya, sedangkan **Mock** memisahkan pengujian logika bisnis dari ketergantungan antarmuka DOM browser (seperti fungsi pop-up toast dan dialog modal), sehingga unit test dapat dieksekusi secara instan dan andal di lingkungan *Continuous Integration* (CI). Sementara itu, **Stub** mengisolasi pengujian dari fluktuasi dependensi eksternal pihak ketiga (seperti API validasi blacklist), dan **Dummy** memenuhi tanda tangan konstruktor tanpa menimbulkan *side-effect*.

---

## Built-in Test Coverage Report

Berikut adalah laporan cakupan pengujian bawaan (*Built-in Test Coverage Report*) yang dihasilkan langsung dari eksekusi `npm test` (`node --test --experimental-test-coverage tests/*.test.js`):

```
> medikahub-testing@1.0.0 test
> node --test --experimental-test-coverage tests/*.test.js

TAP version 13
# Subtest: FS-001: Autentikasi / Login Pasien (AAA Pattern)
    ok 1 - TC-LG-S01: Gagal login jika email dan password kosong
    ok 2 - TC-LG-S02: Gagal login jika email kosong tapi password diisi
    ok 3 - TC-LG-S03: Gagal login jika format email tidak valid
    ok 4 - TC-LG-S04: Gagal login jika password kosong tapi email valid
    ok 5 - TC-LG-S05: Gagal login jika akun tidak terdaftar
    ok 6 - TC-LG-S06: Gagal login jika password salah
    ok 7 - TC-LG-S07: Berhasil login dengan kredensial valid
ok 1 - FS-001: Autentikasi / Login Pasien (AAA Pattern) [9.81ms]

# Subtest: FS-003: Lupa Password & Reset Sandi (AAA Pattern)
    ok 1 - TC-FP-S01: Menolak jika email kosong
    ok 2 - TC-FP-S02: Menolak jika format email tidak valid
    ok 3 - TC-FP-S03: Menolak permintaan reset jika email tidak ditemukan
    ok 4 - TC-FP-S04: Berhasil mengirim kode OTP untuk email terdaftar
    ok 5 - TC-FP-S05: Menolak reset jika password baru kurang dari 8 karakter
    ok 6 - TC-FP-S06: Berhasil mereset sandi baru minimal 8 karakter
ok 2 - FS-003: Lupa Password & Reset Sandi (AAA Pattern) [8.16ms]

# Subtest: FS-004: Pencarian & Filter Dokter (AAA Pattern)
    ok 1 - TC-FD-S01: Memfilter dokter berdasarkan spesialisasi Kardiologi
    ok 2 - TC-FD-S02: Memfilter dokter BPJS di kota Surabaya
    ok 3 - TC-FD-S03: Mengurutkan dokter berdasarkan Rating tertinggi
    ok 4 - TC-FD-S04: Mengurutkan dokter berdasarkan Ulasan terbanyak
    ok 5 - TC-FD-S05: Mengurutkan dokter berdasarkan Abjad Nama (A-Z)
ok 3 - FS-004: Pencarian & Filter Dokter (AAA Pattern) [35.50ms]

# Subtest: FS-005: Eksplorasi & Filter Artikel Medis (AAA Pattern)
    ok 1 - TC-AR-S01: Memfilter artikel berdasarkan kategori Kardiologi
    ok 2 - TC-AR-S02: Mencari artikel berdasarkan kata kunci query pencarian
    ok 3 - TC-AR-S03: Kategori "semua" menampilkan seluruh artikel tanpa filter
ok 4 - FS-005: Eksplorasi & Filter Artikel Medis (AAA Pattern) [3.89ms]

# Subtest: FS-006: Pengajuan Pertanyaan Forum Diskusi (AAA Pattern)
    ok 1 - TC-FQ-S01: Gagal mengajukan jika judul pertanyaan kosong
    ok 2 - TC-FQ-S02: Gagal mengajukan jika detail isi pertanyaan kosong
    ok 3 - TC-FQ-S03: Gagal mengajukan jika judul kurang dari 5 karakter
    ok 4 - TC-FQ-S04: Gagal mengajukan jika kategori spesialisasi belum dipilih
    ok 5 - TC-FQ-S05: Berhasil mengajukan pertanyaan dengan status awal Menunggu
ok 5 - FS-006: Pengajuan Pertanyaan Forum Diskusi (AAA Pattern) [14.28ms]

# Subtest: FS-007: Pendaftaran Agenda & Webinar Kesehatan (AAA Pattern)
    ok 1 - TC-WN-S01: Gagal jika nama pendaftar kosong
    ok 2 - TC-WN-S02: Gagal jika email pendaftar kosong
    ok 3 - TC-WN-S03: Gagal jika format email tidak valid
    ok 4 - TC-WN-S04: Gagal jika format nomor HP salah
    ok 5 - TC-WN-S05: Gagal jika ID agenda webinar tidak ditemukan
    ok 6 - TC-WN-S06: Gagal daftar jika kuota peserta sudah penuh
    ok 7 - TC-WN-S07: Menolak pendaftaran ganda (duplicate email)
    ok 8 - TC-WN-S08: Berhasil mendaftar saat kuota tersedia dan menambah counter peserta
ok 6 - FS-007: Pendaftaran Agenda & Webinar Kesehatan (AAA Pattern) [18.72ms]

# Subtest: FS-008: Peninjauan Modal Detail & Jadwal Dokter (AAA Pattern)
    ok 1 - TC-MD-S01: Mengembalikan error jika ID dokter kosong
    ok 2 - TC-MD-S02: Mengembalikan error jika ID dokter tidak ditemukan
    ok 3 - TC-MD-S03: Berhasil mengambil modal detail lengkap dengan verifikasi STR/SIP IDI dan jadwal
ok 7 - FS-008: Peninjauan Modal Detail & Jadwal Dokter (AAA Pattern) [5.11ms]

# Subtest: Fitur FS-002: Pendaftaran Akun Pasien (Unit Testing White-Box)
    ok 1 - TC-SC-01 / TC-BC-01: Nama kosong harus menghasilkan status INVALID_NAME
    ok 2 - TC-SC-02 / TC-BC-02: Format nomor HP tidak valid harus menghasilkan INVALID_PHONE
    ok 3 - TC-SC-03 / TC-BC-03: Format email tidak valid harus menghasilkan INVALID_EMAIL
    ok 4 - TC-SC-04 / TC-BC-04: Password kurang dari 8 karakter harus menghasilkan INVALID_PASSWORD_LENGTH
    ok 5 - TC-SC-05 / TC-BC-05: Password tanpa huruf kapital dan simbol harus menghasilkan INVALID_PASSWORD_COMPLEXITY
    ok 6 - TC-SC-06 / TC-BC-06: Konfirmasi password berbeda harus menghasilkan PASSWORD_MISMATCH
    ok 7 - TC-SC-07 / TC-BC-07: Email yang sudah terdaftar harus menghasilkan DUPLICATE_EMAIL
    ok 8 - TC-SC-08 / TC-BC-08: Seluruh input valid berhasil mendaftar (status SUCCESS)
ok 8 - Fitur FS-002: Pendaftaran Akun Pasien (Unit Testing White-Box) [15.23ms]

# Subtest: Implementasi Test Double (FS-002: Registrasi Pasien MedikaHub)
    ok 1 - 1. Dummy: Object placeholder untuk parameter logger yang tidak digunakan saat validasi
    ok 2 - 2. Stub: Mengembalikan respon terdefinisi tetap (predefined response) untuk validator email eksternal
    ok 3 - 3. Fake: Menggunakan In-Memory Repository untuk isolasi penyimpanan pengguna tanpa localStorage/database
    ok 4 - 4. Mock: Memverifikasi interaksi pemanggilan metode notifikasi selamat datang
    ok 5 - 5. Spy: Memonitor pemanggilan metode pada objek NotificationService asli tanpa mengganti implementasinya
ok 9 - Implementasi Test Double (FS-002: Registrasi Pasien MedikaHub) [25.53ms]

1..9
# tests 50
# suites 9
# pass 50
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 542.69

# start of coverage report
# ---------------------------------------------------------------------------------------------
# file                           | line % | branch % | funcs % | uncovered lines
# ---------------------------------------------------------------------------------------------
# src                            |        |          |         | 
#  articleService.js             | 100.00 |   100.00 |  100.00 | 
#  doctorDetailService.js        | 100.00 |    76.92 |  100.00 | 
#  doctorService.js              | 100.00 |    94.44 |  100.00 | 
#  forgotPassword.js             | 100.00 |   100.00 |  100.00 | 
#  forumService.js               | 100.00 |    92.31 |  100.00 | 
#  loginPatient.js               | 100.00 |   100.00 |  100.00 | 
#  NotificationService.js        | 100.00 |   100.00 |  100.00 | 
#  PatientRegistrationService.js | 100.00 |    90.91 |  100.00 | 
#  registerPatient.js            | 100.00 |   100.00 |  100.00 | 
#  UserRepository.js             |  74.47 |   100.00 |   37.50 | 10-12 15-16 19-20 34-36 39-40
#  webinarService.js             | 100.00 |    95.00 |  100.00 | 
# tests                          |        |          |         | 
#  allFeatures.test.js           | 100.00 |   100.00 |  100.00 | 
#  registerPatient.test.js       | 100.00 |   100.00 |  100.00 | 
#  testDoubles.test.js           | 100.00 |   100.00 |  100.00 | 
# ---------------------------------------------------------------------------------------------
# all files                      |  99.00 |    96.60 |   94.79 | 
# ---------------------------------------------------------------------------------------------
# end of coverage report
```

---

## GITHUB ISSUES

| Bidang | Detail Keterangan |
| :--- | :--- |
| **GitHub Issue URL** | [https://github.com/riskadeva/MedikaHub/issues/4](https://github.com/riskadeva/MedikaHub/issues/4) |
| **Judul Issue** | `[TEST-WB] Implementasi White-Box Testing (Statement & Branch Coverage) 8 Fitur Utama MedikaHub` |
| **Status** | **Closed (Completed & Verified)** |
| **Assignee** | **riskadeva** (Riska Nurhayati Deva — 202310370311371) |
| **Milestone** | Praktikum Pengujian Perangkat Lunak D — Modul 4 (White-Box Testing & Unit Testing) |
| **Deskripsi Issue** | Melakukan analisis manual Statement Coverage dan Branch Coverage untuk 8 fitur MedikaHub (Login, Register, Forgot Password, Filter Dokter, Filter Artikel, Forum Diskusi, Registrasi Webinar, Modal Detail Dokter), mengimplementasikan unit testing berstandar Arrange-Act-Assert (AAA), isolasi dependensi dengan Test Double (Fake, Mock, Spy, Stub, Dummy), mengukur cakupan kode dengan Built-in Test Coverage Report (50 passing tests), dan menyertakan keterlacakan commit pada branch `testing`. |
