const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { registerPatient } = require('../src/registerPatient');

describe('Fitur FS-002: Pendaftaran Akun Pasien (Unit Testing White-Box)', () => {
  test('TC-SC-01 / TC-BC-01: Nama kosong harus menghasilkan status INVALID_NAME', () => {
    // ==========================================
    // 1. Arrange
    // ==========================================
    const name = '';
    const phone = '081234567890';
    const email = 'riska@medikahub.id';
    const pass = 'Medika#2026';
    const pass2 = 'Medika#2026';
    const existingUsers = [];

    // ==========================================
    // 2. Act
    // ==========================================
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    // ==========================================
    // 3. Assert
    // ==========================================
    assert.strictEqual(result.status, 'INVALID_NAME');
    assert.strictEqual(result.message, 'Nama lengkap wajib diisi.');
  });

  test('TC-SC-02 / TC-BC-02: Format nomor HP tidak valid harus menghasilkan INVALID_PHONE', () => {
    // ==========================================
    // 1. Arrange
    // ==========================================
    const name = 'Riska Deva';
    const phone = '021999'; // tidak sesuai pola seluler Indonesia
    const email = 'riska@medikahub.id';
    const pass = 'Medika#2026';
    const pass2 = 'Medika#2026';
    const existingUsers = [];

    // ==========================================
    // 2. Act
    // ==========================================
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    // ==========================================
    // 3. Assert
    // ==========================================
    assert.strictEqual(result.status, 'INVALID_PHONE');
    assert.strictEqual(result.message, 'Format nomor telepon tidak valid.');
  });

  test('TC-SC-03 / TC-BC-03: Format email tidak valid harus menghasilkan INVALID_EMAIL', () => {
    // ==========================================
    // 1. Arrange
    // ==========================================
    const name = 'Riska Deva';
    const phone = '081234567890';
    const email = 'bukan-email'; // tanpa '@' dan domain
    const pass = 'Medika#2026';
    const pass2 = 'Medika#2026';
    const existingUsers = [];

    // ==========================================
    // 2. Act
    // ==========================================
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    // ==========================================
    // 3. Assert
    // ==========================================
    assert.strictEqual(result.status, 'INVALID_EMAIL');
    assert.strictEqual(result.message, 'Format email tidak valid.');
  });

  test('TC-SC-04 / TC-BC-04: Password kurang dari 8 karakter harus menghasilkan INVALID_PASSWORD_LENGTH', () => {
    // ==========================================
    // 1. Arrange
    // ==========================================
    const name = 'Riska Deva';
    const phone = '081234567890';
    const email = 'riska@medikahub.id';
    const pass = 'Med#1'; // hanya 5 karakter
    const pass2 = 'Med#1';
    const existingUsers = [];

    // ==========================================
    // 2. Act
    // ==========================================
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    // ==========================================
    // 3. Assert
    // ==========================================
    assert.strictEqual(result.status, 'INVALID_PASSWORD_LENGTH');
    assert.strictEqual(result.message, 'Password minimal 8 karakter.');
  });

  test('TC-SC-05 / TC-BC-05: Password tanpa huruf kapital dan simbol harus menghasilkan INVALID_PASSWORD_COMPLEXITY', () => {
    // ==========================================
    // 1. Arrange
    // ==========================================
    const name = 'Riska Deva';
    const phone = '081234567890';
    const email = 'riska@medikahub.id';
    const pass = 'medikahub123'; // tanpa kapital dan simbol
    const pass2 = 'medikahub123';
    const existingUsers = [];

    // ==========================================
    // 2. Act
    // ==========================================
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    // ==========================================
    // 3. Assert
    // ==========================================
    assert.strictEqual(result.status, 'INVALID_PASSWORD_COMPLEXITY');
    assert.strictEqual(result.message, 'Password harus mengandung huruf kapital, angka, dan simbol.');
  });

  test('TC-SC-06 / TC-BC-06: Konfirmasi password berbeda harus menghasilkan PASSWORD_MISMATCH', () => {
    // ==========================================
    // 1. Arrange
    // ==========================================
    const name = 'Riska Deva';
    const phone = '081234567890';
    const email = 'riska@medikahub.id';
    const pass = 'Medika#2026';
    const pass2 = 'SalahKonfirmasi#99';
    const existingUsers = [];

    // ==========================================
    // 2. Act
    // ==========================================
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    // ==========================================
    // 3. Assert
    // ==========================================
    assert.strictEqual(result.status, 'PASSWORD_MISMATCH');
    assert.strictEqual(result.message, 'Konfirmasi password tidak sama.');
  });

  test('TC-SC-07 / TC-BC-07: Email yang sudah terdaftar harus menghasilkan DUPLICATE_EMAIL', () => {
    // ==========================================
    // 1. Arrange
    // ==========================================
    const name = 'Riska Deva';
    const phone = '081234567890';
    const email = 'pasien.lama@medikahub.id';
    const pass = 'Medika#2026';
    const pass2 = 'Medika#2026';
    const existingUsers = [{ email: 'pasien.lama@medikahub.id', name: 'Pasien Lama' }];

    // ==========================================
    // 2. Act
    // ==========================================
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    // ==========================================
    // 3. Assert
    // ==========================================
    assert.strictEqual(result.status, 'DUPLICATE_EMAIL');
    assert.strictEqual(result.message, 'Email sudah terdaftar. Gunakan email lain.');
  });

  test('TC-SC-08 / TC-BC-08: Seluruh input valid berhasil mendaftar (status SUCCESS)', () => {
    // ==========================================
    // 1. Arrange
    // ==========================================
    const name = 'Riska Deva';
    const phone = '081234567890';
    const email = 'pasien.baru@medikahub.id';
    const pass = 'Medika#2026';
    const pass2 = 'Medika#2026';
    const existingUsers = [];

    // ==========================================
    // 2. Act
    // ==========================================
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    // ==========================================
    // 3. Assert
    // ==========================================
    assert.strictEqual(result.status, 'SUCCESS');
    assert.strictEqual(result.message, 'Pendaftaran berhasil! Akun telah dibuat.');
    assert.strictEqual(existingUsers.length, 1);
    assert.strictEqual(existingUsers[0].email, 'pasien.baru@medikahub.id');
    assert.strictEqual(existingUsers[0].name, 'Riska Deva');
  });
});
