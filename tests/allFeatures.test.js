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
  test('TC-FS001-01: Gagal login jika email dan password kosong', () => {
    // Arrange
    const email = '';
    const pass = '';
    const users = [{ email: 'pasien@medikahub.id', pass: 'Medika#2026' }];

    // Act
    const res = loginPatient(email, pass, users);

    // Assert
    assert.strictEqual(res.status, 'INVALID_EMPTY');
    assert.strictEqual(res.message, 'Email dan password wajib diisi.');
  });

  test('TC-FS001-02: Gagal login jika format email tidak valid', () => {
    // Arrange
    const email = 'bukan-email';
    const pass = 'Medika#2026';
    const users = [];

    // Act
    const res = loginPatient(email, pass, users);

    // Assert
    assert.strictEqual(res.status, 'INVALID_EMAIL_FORMAT');
  });

  test('TC-FS001-03: Gagal login jika password salah', () => {
    // Arrange
    const email = 'pasien@medikahub.id';
    const pass = 'PasswordSalah#1';
    const users = [{ email: 'pasien@medikahub.id', pass: 'Medika#2026', name: 'Riska Deva' }];

    // Act
    const res = loginPatient(email, pass, users);

    // Assert
    assert.strictEqual(res.status, 'WRONG_PASSWORD');
  });

  test('TC-FS001-04: Berhasil login dengan kredensial valid', () => {
    // Arrange
    const email = 'pasien@medikahub.id';
    const pass = 'Medika#2026';
    const users = [{ email: 'pasien@medikahub.id', pass: 'Medika#2026', name: 'Riska Deva', phone: '081234567890' }];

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
  test('TC-FS003-01: Menolak permintaan reset jika email tidak ditemukan', () => {
    // Arrange
    const email = 'tidakada@medikahub.id';
    const users = [{ email: 'terdaftar@medikahub.id', pass: 'Lama#2026' }];

    // Act
    const res = requestPasswordReset(email, users);

    // Assert
    assert.strictEqual(res.status, 'EMAIL_NOT_FOUND');
  });

  test('TC-FS003-02: Berhasil mengirim kode OTP untuk email terdaftar', () => {
    // Arrange
    const email = 'terdaftar@medikahub.id';
    const users = [{ email: 'terdaftar@medikahub.id', pass: 'Lama#2026' }];

    // Act
    const res = requestPasswordReset(email, users);

    // Assert
    assert.strictEqual(res.status, 'OTP_SENT');
    assert.strictEqual(res.otp, '123456');
  });

  test('TC-FS003-03: Berhasil mereset sandi baru minimal 8 karakter', () => {
    // Arrange
    const email = 'terdaftar@medikahub.id';
    const users = [{ email: 'terdaftar@medikahub.id', pass: 'Lama#2026' }];
    const newPass = 'SandiBaru#2027';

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

  test('TC-FS004-01: Memfilter dokter berdasarkan spesialisasi Kardiologi', () => {
    // Arrange
    const filters = { spec: 'Kardiologi' };

    // Act
    const res = filterDoctors(dummyDoctors, filters);

    // Assert
    assert.strictEqual(res.count, 2);
    assert.ok(res.data.every(d => d.spec === 'Kardiologi'));
  });

  test('TC-FS004-02: Memfilter dokter BPJS di kota Surabaya', () => {
    // Arrange
    const filters = { kota: 'Surabaya', bpjs: true };

    // Act
    const res = filterDoctors(dummyDoctors, filters);

    // Assert
    assert.strictEqual(res.count, 1);
    assert.strictEqual(res.data[0].id, 'd3');
  });

  test('TC-FS004-03: Mengurutkan dokter berdasarkan Rating tertinggi', () => {
    // Arrange
    const filters = { sortBy: 'Rating' };

    // Act
    const res = filterDoctors(dummyDoctors, filters);

    // Assert
    assert.strictEqual(res.data[0].name, 'dr. Andi, Sp.JP');
    assert.strictEqual(res.data[0].rating, 4.9);
  });
});

// =============================================================================
// FS-005: Eksplorasi & Filter Info Penyakit (Artikel)
// =============================================================================
describe('FS-005: Eksplorasi & Filter Artikel Medis (AAA Pattern)', () => {
  const dummyArticles = [
    { id: 'a1', title: 'Mengenal Gejala Aritmia Jantung', cat: 'Kardiologi', tags: ['jantung', 'aritmia'] },
    { id: 'a2', title: 'Panduan Imunisasi Balita', cat: 'Pediatri', tags: ['imunisasi', 'anak'] },
    { id: 'a3', title: 'Pola Makan Sehat Penderita Diabetes', cat: 'Penyakit Dalam', tags: ['gula', 'diet'] }
  ];

  test('TC-FS005-01: Memfilter artikel berdasarkan kategori Kardiologi', () => {
    // Arrange
    const filterParams = { category: 'Kardiologi' };

    // Act
    const res = filterArticles(dummyArticles, filterParams);

    // Assert
    assert.strictEqual(res.count, 1);
    assert.strictEqual(res.articles[0].id, 'a1');
  });

  test('TC-FS005-02: Mencari artikel berdasarkan kata kunci query pencarian', () => {
    // Arrange
    const filterParams = { query: 'imunisasi' };

    // Act
    const res = filterArticles(dummyArticles, filterParams);

    // Assert
    assert.strictEqual(res.count, 1);
    assert.strictEqual(res.articles[0].title, 'Panduan Imunisasi Balita');
  });
});

// =============================================================================
// FS-006: Pengajuan Pertanyaan Forum Diskusi
// =============================================================================
describe('FS-006: Pengajuan Pertanyaan Forum Diskusi (AAA Pattern)', () => {
  test('TC-FS006-01: Gagal mengajukan jika judul pertanyaan kosong', () => {
    // Arrange
    const question = { title: '', body: 'Saya sering merasa pusing saat bangun tidur.', cat: 'Kardiologi', user: 'Riska' };
    const questionsList = [];

    // Act
    const res = submitForumQuestion(question, questionsList);

    // Assert
    assert.strictEqual(res.status, 'INVALID_TITLE');
  });

  test('TC-FS006-02: Berhasil mengajukan pertanyaan dengan status awal Menunggu', () => {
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
    assert.strictEqual(questionsList[0].user, 'Riska Deva');
  });
});

// =============================================================================
// FS-007: Pendaftaran Agenda & Webinar Kesehatan
// =============================================================================
describe('FS-007: Pendaftaran Agenda & Webinar Kesehatan (AAA Pattern)', () => {
  const webinars = [
    { id: 'w1', judul: 'Webinar Jantung Sehat 2026', quota: 50, daftar: 49 },
    { id: 'w2', judul: 'Seminar Diabetes Melitus', quota: 30, daftar: 30 } // kuota penuh
  ];

  test('TC-FS007-01: Gagal daftar jika kuota peserta sudah penuh', () => {
    // Arrange
    const regData = { nama: 'Riska Deva', email: 'riska@medikahub.id', hp: '081234567890' };
    const registeredList = [];

    // Act
    const res = registerWebinar('w2', regData, webinars, registeredList);

    // Assert
    assert.strictEqual(res.status, 'QUOTA_FULL');
  });

  test('TC-FS007-02: Berhasil mendaftar saat kuota tersedia dan menambah counter peserta', () => {
    // Arrange
    const regData = { nama: 'Riska Deva', email: 'riska@medikahub.id', hp: '081234567890' };
    const registeredList = [];

    // Act
    const res = registerWebinar('w1', regData, webinars, registeredList);

    // Assert
    assert.strictEqual(res.status, 'SUCCESS');
    assert.strictEqual(registeredList.length, 1);
    assert.strictEqual(webinars[0].daftar, 50); // kuota bertambah jadi 50
  });

  test('TC-FS007-03: Menolak pendaftaran ganda (duplicate email) pada webinar yang sama', () => {
    // Arrange
    const freshWebinars = [{ id: 'w1', judul: 'Webinar Jantung Sehat 2026', quota: 50, daftar: 10 }];
    const regData = { nama: 'Riska Deva', email: 'riska@medikahub.id', hp: '081234567890' };
    const registeredList = [{ webinarId: 'w1', email: 'riska@medikahub.id' }];

    // Act
    const res = registerWebinar('w1', regData, freshWebinars, registeredList);

    // Assert
    assert.strictEqual(res.status, 'DUPLICATE_REGISTRATION');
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

  test('TC-FS008-01: Mengembalikan error jika ID dokter tidak ditemukan', () => {
    // Arrange
    const doctorId = 'id-tidak-ada';

    // Act
    const res = getDoctorDetail(doctorId, doctorsList);

    // Assert
    assert.strictEqual(res.status, 'DOCTOR_NOT_FOUND');
  });

  test('TC-FS008-02: Berhasil mengambil modal detail lengkap dengan verifikasi STR/SIP IDI dan jadwal', () => {
    // Arrange
    const doctorId = 'doc-af';

    // Act
    const res = getDoctorDetail(doctorId, doctorsList);

    // Assert
    assert.strictEqual(res.status, 'SUCCESS');
    assert.strictEqual(res.doctor.name, 'dr. Riska Nurhayati Deva, Sp.JP');
    assert.strictEqual(res.doctor.isVerifiedIDI, true);
    assert.strictEqual(res.doctor.scheduleCount, 2);
    assert.strictEqual(res.doctor.schedule[0].day, 'Senin');
  });
});
