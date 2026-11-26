const { describe, test } = require('node:test');
const assert = require('node:assert/strict');

const { loginPatient } = require('../src/loginPatient');
const { requestPasswordReset } = require('../src/forgotPassword');
const { filterDoctors } = require('../src/doctorService');
const { filterArticles } = require('../src/articleService');
const { submitForumQuestion } = require('../src/forumService');
const { registerWebinar } = require('../src/webinarService');
const { getDoctorDetail } = require('../src/doctorDetailService');

// =============================================================================
// FS-001: Autentikasi / Login Pasien
// =============================================================================
describe('FS-001: Autentikasi / Login Pasien (AAA Pattern)', () => {
  test('TC-LG-S01: Gagal login jika email dan password kosong', () => {
    // Arrange
    const email = '', pass = '', users = [{ email: 'pasien@medikahub.id', pass: 'Medika#2026' }];
    // Act
    const res = loginPatient(email, pass, users);
    // Assert
    assert.strictEqual(res.status, 'INVALID_EMPTY');
  });

  test('TC-LG-S02: Gagal login jika email kosong tapi password diisi', () => {
    // Arrange
    const email = '', pass = 'Medika#2026', users = [];
    // Act
    const res = loginPatient(email, pass, users);
    // Assert
    assert.strictEqual(res.status, 'INVALID_EMAIL_EMPTY');
  });

  test('TC-LG-S03: Gagal login jika format email tidak valid', () => {
    // Arrange
    const email = 'bukan-email', pass = 'Medika#2026', users = [];
    // Act
    const res = loginPatient(email, pass, users);
    // Assert
    assert.strictEqual(res.status, 'INVALID_EMAIL_FORMAT');
  });

  test('TC-LG-S04: Gagal login jika password kosong tapi email valid', () => {
    // Arrange
    const email = 'pasien@medikahub.id', pass = '', users = [];
    // Act
    const res = loginPatient(email, pass, users);
    // Assert
    assert.strictEqual(res.status, 'INVALID_PASSWORD_EMPTY');
  });

  test('TC-LG-S05: Gagal login jika akun tidak terdaftar', () => {
    // Arrange
    const email = 'tidakada@medikahub.id', pass = 'Medika#2026', users = [{ email: 'lain@medikahub.id', pass: 'Medika#2026' }];
    // Act
    const res = loginPatient(email, pass, users);
    // Assert
    assert.strictEqual(res.status, 'USER_NOT_FOUND');
  });

  test('TC-LG-S06: Gagal login jika password salah', () => {
    // Arrange
    const email = 'pasien@medikahub.id', pass = 'PasswordSalah#1', users = [{ email: 'pasien@medikahub.id', pass: 'Medika#2026', name: 'Riska Deva' }];
    // Act
    const res = loginPatient(email, pass, users);
    // Assert
    assert.strictEqual(res.status, 'WRONG_PASSWORD');
  });

  test('TC-LG-S07: Berhasil login dengan kredensial valid', () => {
    // Arrange
    const email = 'pasien@medikahub.id', pass = 'Medika#2026', users = [{ email: 'pasien@medikahub.id', pass: 'Medika#2026', name: 'Riska Deva', phone: '081234567890' }];
    // Act
    const res = loginPatient(email, pass, users);
    // Assert
    assert.strictEqual(res.status, 'SUCCESS');
    assert.strictEqual(res.user.name, 'Riska Deva');
  });
});

// =============================================================================
// FS-003: Forgot Password & Reset Sandi
// =============================================================================
describe('FS-003: Lupa Password & Reset Sandi (AAA Pattern)', () => {
  test('TC-FP-S01: Menolak jika email kosong', () => {
    // Arrange
    const email = '', users = [];
    // Act
    const res = requestPasswordReset(email, users);
    // Assert
    assert.strictEqual(res.status, 'INVALID_EMAIL_EMPTY');
  });

  test('TC-FP-S02: Menolak jika format email tidak valid', () => {
    // Arrange
    const email = 'salah-format', users = [];
    // Act
    const res = requestPasswordReset(email, users);
    // Assert
    assert.strictEqual(res.status, 'INVALID_EMAIL_FORMAT');
  });

  test('TC-FP-S03: Menolak permintaan reset jika email tidak ditemukan', () => {
    // Arrange
    const email = 'tidakada@medikahub.id', users = [{ email: 'terdaftar@medikahub.id', pass: 'Lama#2026' }];
    // Act
    const res = requestPasswordReset(email, users);
    // Assert
    assert.strictEqual(res.status, 'EMAIL_NOT_FOUND');
  });

  test('TC-FP-S04: Berhasil mengirim kode OTP untuk email terdaftar', () => {
    // Arrange
    const email = 'terdaftar@medikahub.id', users = [{ email: 'terdaftar@medikahub.id', pass: 'Lama#2026' }];
    // Act
    const res = requestPasswordReset(email, users);
    // Assert
    assert.strictEqual(res.status, 'OTP_SENT');
    assert.strictEqual(res.otp, '123456');
  });

  test('TC-FP-S05: Menolak reset jika password baru kurang dari 8 karakter', () => {
    // Arrange
    const email = 'terdaftar@medikahub.id', users = [{ email: 'terdaftar@medikahub.id', pass: 'Lama#2026' }], newPass = 'Pendek1';
    // Act
    const res = requestPasswordReset(email, users, newPass);
    // Assert
    assert.strictEqual(res.status, 'INVALID_NEW_PASSWORD_LENGTH');
  });

  test('TC-FP-S06: Berhasil mereset sandi baru minimal 8 karakter', () => {
    // Arrange
    const email = 'terdaftar@medikahub.id', users = [{ email: 'terdaftar@medikahub.id', pass: 'Lama#2026' }], newPass = 'SandiBaru#2027';
    // Act
    const res = requestPasswordReset(email, users, newPass);
    // Assert
    assert.strictEqual(res.status, 'RESET_SUCCESS');
    assert.strictEqual(users[0].pass, 'SandiBaru#2027');
  });
});

// =============================================================================
// FS-004: Pencarian & Filter Dokter
// =============================================================================
describe('FS-004: Pencarian & Filter Dokter (AAA Pattern)', () => {
  const dummyDoctors = [
    { id: 'd1', name: 'dr. Andi, Sp.JP', spec: 'Kardiologi', kota: 'Jakarta', bpjs: true, rating: 4.9, reviews: 120 },
    { id: 'd2', name: 'dr. Budi, Sp.A', spec: 'Pediatri', kota: 'Surabaya', bpjs: false, rating: 4.7, reviews: 80 },
    { id: 'd3', name: 'dr. Citra, Sp.JP', spec: 'Kardiologi', kota: 'Surabaya', bpjs: true, rating: 4.8, reviews: 95 }
  ];

  test('TC-FD-S01: Memfilter dokter berdasarkan spesialisasi Kardiologi', () => {
    // Arrange
    const filters = { spec: 'Kardiologi' };
    // Act
    const res = filterDoctors(dummyDoctors, filters);
    // Assert
    assert.strictEqual(res.count, 2);
    assert.ok(res.data.every(d => d.spec === 'Kardiologi'));
  });

  test('TC-FD-S02: Memfilter dokter BPJS di kota Surabaya', () => {
    // Arrange
    const filters = { kota: 'Surabaya', bpjs: true };
    // Act
    const res = filterDoctors(dummyDoctors, filters);
    // Assert
    assert.strictEqual(res.count, 1);
    assert.strictEqual(res.data[0].id, 'd3');
  });

  test('TC-FD-S03: Mengurutkan dokter berdasarkan Rating tertinggi', () => {
    // Arrange
    const filters = { sortBy: 'Rating' };
    // Act
    const res = filterDoctors(dummyDoctors, filters);
    // Assert
    assert.strictEqual(res.data[0].name, 'dr. Andi, Sp.JP');
  });

  test('TC-FD-S04: Mengurutkan dokter berdasarkan Ulasan terbanyak', () => {
    // Arrange
    const filters = { sortBy: 'Ulasan' };
    // Act
    const res = filterDoctors(dummyDoctors, filters);
    // Assert
    assert.strictEqual(res.data[0].reviews, 120);
  });

  test('TC-FD-S05: Mengurutkan dokter berdasarkan Abjad Nama (A-Z)', () => {
    // Arrange
    const filters = { sortBy: 'Nama (A-Z)' };
    // Act
    const res = filterDoctors(dummyDoctors, filters);
    // Assert
    assert.strictEqual(res.data[0].name, 'dr. Andi, Sp.JP');
    assert.strictEqual(res.data[2].name, 'dr. Citra, Sp.JP');
  });
});

// =============================================================================
// FS-005: Eksplorasi & Filter Info Penyakit (Artikel)
// =============================================================================
describe('FS-005: Eksplorasi & Filter Artikel Medis (AAA Pattern)', () => {
  const dummyArticles = [
    { id: 'a1', title: 'Mengenal Gejala Aritmia Jantung', cat: 'Kardiologi', preview: 'Aritmia adalah gangguan detak jantung.', tags: ['jantung', 'aritmia'] },
    { id: 'a2', title: 'Panduan Imunisasi Balita', cat: 'Pediatri', preview: 'Jadwal lengkap vaksinasi anak.', tags: ['imunisasi', 'anak'] },
    { id: 'a3', title: 'Pola Makan Sehat Penderita Diabetes', cat: 'Penyakit Dalam', preview: 'Tips mengontrol gula darah.', tags: ['gula', 'diet'] }
  ];

  test('TC-AR-S01: Memfilter artikel berdasarkan kategori Kardiologi', () => {
    // Arrange
    const filterParams = { category: 'Kardiologi' };
    // Act
    const res = filterArticles(dummyArticles, filterParams);
    // Assert
    assert.strictEqual(res.count, 1);
    assert.strictEqual(res.articles[0].id, 'a1');
  });

  test('TC-AR-S02: Mencari artikel berdasarkan kata kunci query pencarian', () => {
    // Arrange
    const filterParams = { query: 'imunisasi' };
    // Act
    const res = filterArticles(dummyArticles, filterParams);
    // Assert
    assert.strictEqual(res.count, 1);
    assert.strictEqual(res.articles[0].title, 'Panduan Imunisasi Balita');
  });

  test('TC-AR-S03: Kategori "semua" menampilkan seluruh artikel tanpa filter', () => {
    // Arrange
    const filterParams = { category: 'semua' };
    // Act
    const res = filterArticles(dummyArticles, filterParams);
    // Assert
    assert.strictEqual(res.count, 3);
  });
});

// =============================================================================
// FS-006: Pengajuan Pertanyaan Forum Diskusi
// =============================================================================
describe('FS-006: Pengajuan Pertanyaan Forum Diskusi (AAA Pattern)', () => {
  test('TC-FQ-S01: Gagal mengajukan jika judul pertanyaan kosong', () => {
    // Arrange
    const question = { title: '', body: 'Saya sering merasa pusing saat bangun tidur.', cat: 'Kardiologi', user: 'Riska' };
    // Act
    const res = submitForumQuestion(question, []);
    // Assert
    assert.strictEqual(res.status, 'INVALID_TITLE');
  });

  test('TC-FQ-S02: Gagal mengajukan jika detail isi pertanyaan kosong', () => {
    // Arrange
    const question = { title: 'Nyeri Dada Kiri', body: '', cat: 'Kardiologi', user: 'Riska' };
    // Act
    const res = submitForumQuestion(question, []);
    // Assert
    assert.strictEqual(res.status, 'INVALID_BODY');
  });

  test('TC-FQ-S03: Gagal mengajukan jika judul kurang dari 5 karakter', () => {
    // Arrange
    const question = { title: 'Flu', body: 'Sudah 3 hari pusing berputar.', cat: 'Kardiologi', user: 'Riska' };
    // Act
    const res = submitForumQuestion(question, []);
    // Assert
    assert.strictEqual(res.status, 'INVALID_TITLE_LENGTH');
  });

  test('TC-FQ-S04: Gagal mengajukan jika kategori spesialisasi belum dipilih', () => {
    // Arrange
    const question = { title: 'Pusing Kepala Berat', body: 'Sudah 3 hari pusing berputar.', cat: '', user: 'Riska' };
    // Act
    const res = submitForumQuestion(question, []);
    // Assert
    assert.strictEqual(res.status, 'INVALID_CATEGORY');
  });

  test('TC-FQ-S05: Berhasil mengajukan pertanyaan dengan status awal Menunggu', () => {
    // Arrange
    const question = {
      title: 'Apakah nyeri dada sebelah kiri selalu gejala serangan jantung?',
      body: 'Mohon penjelasannya dokter, saya merasakan nyeri sejak 2 hari lalu.',
      cat: 'Kardiologi',
      user: 'Riska Deva'
    };
    const questionsList = [];
    // Act
    const res = submitForumQuestion(question, questionsList);
    // Assert
    assert.strictEqual(res.status, 'SUCCESS');
    assert.strictEqual(questionsList.length, 1);
    assert.strictEqual(questionsList[0].status, 'Menunggu');
  });
});

// =============================================================================
// FS-007: Pendaftaran Agenda & Webinar Kesehatan
// =============================================================================
describe('FS-007: Pendaftaran Agenda & Webinar Kesehatan (AAA Pattern)', () => {
  const webinars = [
    { id: 'w1', judul: 'Webinar Jantung Sehat 2026', quota: 50, daftar: 10 },
    { id: 'w2', judul: 'Seminar Diabetes Melitus', quota: 30, daftar: 30 } // kuota penuh
  ];

  test('TC-WN-S01: Gagal jika nama pendaftar kosong', () => {
    // Arrange
    const reg = { nama: '', email: 'riska@medikahub.id', hp: '081234567890' };
    // Act
    const res = registerWebinar('w1', reg, webinars, []);
    // Assert
    assert.strictEqual(res.status, 'INVALID_NAME');
  });

  test('TC-WN-S02: Gagal jika email pendaftar kosong', () => {
    // Arrange
    const reg = { nama: 'Riska Deva', email: '', hp: '081234567890' };
    // Act
    const res = registerWebinar('w1', reg, webinars, []);
    // Assert
    assert.strictEqual(res.status, 'INVALID_EMAIL_EMPTY');
  });

  test('TC-WN-S03: Gagal jika format email tidak valid', () => {
    // Arrange
    const reg = { nama: 'Riska Deva', email: 'bukan-email', hp: '081234567890' };
    // Act
    const res = registerWebinar('w1', reg, webinars, []);
    // Assert
    assert.strictEqual(res.status, 'INVALID_EMAIL_FORMAT');
  });

  test('TC-WN-S04: Gagal jika format nomor HP salah', () => {
    // Arrange
    const reg = { nama: 'Riska Deva', email: 'riska@medikahub.id', hp: 'abc123' };
    // Act
    const res = registerWebinar('w1', reg, webinars, []);
    // Assert
    assert.strictEqual(res.status, 'INVALID_PHONE_FORMAT');
  });

  test('TC-WN-S05: Gagal jika ID agenda webinar tidak ditemukan', () => {
    // Arrange
    const reg = { nama: 'Riska Deva', email: 'riska@medikahub.id', hp: '081234567890' };
    // Act
    const res = registerWebinar('id-salah', reg, webinars, []);
    // Assert
    assert.strictEqual(res.status, 'WEBINAR_NOT_FOUND');
  });

  test('TC-WN-S06: Gagal daftar jika kuota peserta sudah penuh', () => {
    // Arrange
    const reg = { nama: 'Riska Deva', email: 'riska@medikahub.id', hp: '081234567890' };
    // Act
    const res = registerWebinar('w2', reg, webinars, []);
    // Assert
    assert.strictEqual(res.status, 'QUOTA_FULL');
  });

  test('TC-WN-S07: Menolak pendaftaran ganda (duplicate email)', () => {
    // Arrange
    const reg = { nama: 'Riska Deva', email: 'riska@medikahub.id', hp: '081234567890' };
    const regList = [{ webinarId: 'w1', email: 'riska@medikahub.id' }];
    // Act
    const res = registerWebinar('w1', reg, webinars, regList);
    // Assert
    assert.strictEqual(res.status, 'DUPLICATE_REGISTRATION');
  });

  test('TC-WN-S08: Berhasil mendaftar saat kuota tersedia dan menambah counter peserta', () => {
    // Arrange
    const reg = { nama: 'Riska Deva', email: 'riska.baru@medikahub.id', hp: '081234567890' };
    const regList = [];
    const webList = [{ id: 'w1', judul: 'Webinar', quota: 50, daftar: 10 }];
    // Act
    const res = registerWebinar('w1', reg, webList, regList);
    // Assert
    assert.strictEqual(res.status, 'SUCCESS');
    assert.strictEqual(webList[0].daftar, 11);
  });
});

// =============================================================================
// FS-008: Peninjauan Modal Detail & Jadwal Dokter
// =============================================================================
describe('FS-008: Peninjauan Modal Detail & Jadwal Dokter (AAA Pattern)', () => {
  const doctorsList = [
    {
      id: 'doc-af',
      name: 'dr. Riska Nurhayati Deva, Sp.JP',
      spec: 'Kardiologi',
      hospital: 'RS Jantung Harapan',
      kota: 'Jakarta',
      rating: 4.9,
      reviews: 127,
      bpjs: true,
      str: 'STR-12345678',
      sip: 'SIP-98765432',
      schedule: [
        { day: 'Senin', time: '08.00 - 12.00', loc: 'RS Jantung Harapan' },
        { day: 'Rabu', time: '08.00 - 12.00', loc: 'RS Jantung Harapan' }
      ],
      bio: 'Spesialis Jantung dan Pembuluh Darah dengan pengalaman 15 tahun.'
    }
  ];

  test('TC-MD-S01: Mengembalikan error jika ID dokter kosong', () => {
    // Arrange
    const doctorId = '';
    // Act
    const res = getDoctorDetail(doctorId, doctorsList);
    // Assert
    assert.strictEqual(res.status, 'INVALID_ID');
  });

  test('TC-MD-S02: Mengembalikan error jika ID dokter tidak ditemukan', () => {
    // Arrange
    const doctorId = 'id-tidak-ada';
    // Act
    const res = getDoctorDetail(doctorId, doctorsList);
    // Assert
    assert.strictEqual(res.status, 'DOCTOR_NOT_FOUND');
  });

  test('TC-MD-S03: Berhasil mengambil modal detail lengkap dengan verifikasi STR/SIP IDI dan jadwal', () => {
    // Arrange
    const doctorId = 'doc-af';
    // Act
    const res = getDoctorDetail(doctorId, doctorsList);
    // Assert
    assert.strictEqual(res.status, 'SUCCESS');
    assert.strictEqual(res.doctor.name, 'dr. Riska Nurhayati Deva, Sp.JP');
    assert.strictEqual(res.doctor.isVerifiedIDI, true);
    assert.strictEqual(res.doctor.scheduleCount, 2);
  });
});
