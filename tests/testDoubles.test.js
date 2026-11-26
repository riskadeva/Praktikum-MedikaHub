const { describe, test, mock } = require('node:test');
const assert = require('node:assert/strict');
const { PatientRegistrationService } = require('../src/PatientRegistrationService');
const { FakeUserRepository } = require('../src/UserRepository');
const { NotificationService } = require('../src/NotificationService');

describe('Implementasi Test Double (FS-002: Registrasi Pasien MedikaHub)', () => {
  // =========================================================================
  // 1. DUMMY OBJECT
  // =========================================================================
  test('1. Dummy: Object placeholder untuk parameter logger yang tidak digunakan saat validasi', () => {
    // -------------------------------------------------------------
    // Arrange
    // -------------------------------------------------------------
    // dummyAuditLogger hanya untuk memenuhi dependensi constructor
    const dummyAuditLogger = {};
    const fakeRepo = new FakeUserRepository();
    const service = new PatientRegistrationService(fakeRepo, null, dummyAuditLogger);

    // -------------------------------------------------------------
    // Act
    // -------------------------------------------------------------
    // Menguji skenario nama kosong
    const result = service.register('', '081234567890', 'riska@medikahub.id', 'Medika#2026', 'Medika#2026');

    // -------------------------------------------------------------
    // Assert
    // -------------------------------------------------------------
    assert.strictEqual(result.status, 'INVALID_NAME');
    assert.strictEqual(result.message, 'Nama lengkap wajib diisi.');
  });

  // =========================================================================
  // 2. STUB OBJECT
  // =========================================================================
  test('2. Stub: Mengembalikan respon terdefinisi tetap (predefined response) untuk validator email eksternal', () => {
    // -------------------------------------------------------------
    // Arrange
    // -------------------------------------------------------------
    // emailValidatorStub selalu mengembalikan false untuk mensimulasikan email blacklist/invalid dari service pihak ketiga
    const emailValidatorStub = {
      isValid: () => false
    };
    const fakeRepo = new FakeUserRepository();
    const service = new PatientRegistrationService(fakeRepo, null, null, emailValidatorStub);

    // -------------------------------------------------------------
    // Act
    // -------------------------------------------------------------
    const result = service.register('Riska Deva', '081234567890', 'blacklisted@domain.com', 'Medika#2026', 'Medika#2026');

    // -------------------------------------------------------------
    // Assert
    // -------------------------------------------------------------
    assert.strictEqual(result.status, 'INVALID_EMAIL');
    assert.strictEqual(result.message, 'Format email tidak valid.');
  });

  // =========================================================================
  // 3. FAKE OBJECT
  // =========================================================================
  test('3. Fake: Menggunakan In-Memory Repository untuk isolasi penyimpanan pengguna tanpa localStorage/database', () => {
    // -------------------------------------------------------------
    // Arrange
    // -------------------------------------------------------------
    const fakeRepo = new FakeUserRepository();
    const service = new PatientRegistrationService(fakeRepo, null);

    // -------------------------------------------------------------
    // Act
    // -------------------------------------------------------------
    const result = service.register('Riska Deva', '081234567890', 'pasien.baru@medikahub.id', 'Medika#2026', 'Medika#2026');

    // -------------------------------------------------------------
    // Assert
    // -------------------------------------------------------------
    assert.strictEqual(result.status, 'SUCCESS');
    assert.strictEqual(fakeRepo.getAll().length, 1);
    assert.strictEqual(fakeRepo.getAll()[0].email, 'pasien.baru@medikahub.id');
    assert.strictEqual(fakeRepo.getAll()[0].name, 'Riska Deva');
  });

  // =========================================================================
  // 4. MOCK OBJECT
  // =========================================================================
  test('4. Mock: Memverifikasi interaksi pemanggilan metode notifikasi selamat datang', () => {
    // -------------------------------------------------------------
    // Arrange
    // -------------------------------------------------------------
    const fakeRepo = new FakeUserRepository();
    const mockSendWelcome = mock.fn();
    const notificationMock = {
      sendWelcome: mockSendWelcome
    };

    const service = new PatientRegistrationService(fakeRepo, notificationMock);

    // -------------------------------------------------------------
    // Act
    // -------------------------------------------------------------
    const result = service.register('Riska Deva', '081234567890', 'pasien.mock@medikahub.id', 'Medika#2026', 'Medika#2026');

    // -------------------------------------------------------------
    // Assert
    // -------------------------------------------------------------
    assert.strictEqual(result.status, 'SUCCESS');
    // Verifikasi mock dipanggil tepat 1 kali
    assert.strictEqual(mockSendWelcome.mock.callCount(), 1);
    // Verifikasi argumen pemanggilan mock
    const callArgs = mockSendWelcome.mock.calls[0].arguments;
    assert.strictEqual(callArgs[0], 'pasien.mock@medikahub.id');
    assert.strictEqual(callArgs[1], 'Riska Deva');
  });

  // =========================================================================
  // 5. SPY OBJECT
  // =========================================================================
  test('5. Spy: Memonitor pemanggilan metode pada objek NotificationService asli tanpa mengganti implementasinya', () => {
    // -------------------------------------------------------------
    // Arrange
    // -------------------------------------------------------------
    const fakeRepo = new FakeUserRepository();
    const realNotificationService = new NotificationService('toast');
    // Pasang Spy pada metode sendWelcome milik realNotificationService
    const spySendWelcome = mock.method(realNotificationService, 'sendWelcome');

    const service = new PatientRegistrationService(fakeRepo, realNotificationService);

    // -------------------------------------------------------------
    // Act
    // -------------------------------------------------------------
    const result = service.register('Riska Deva', '081234567890', 'pasien.spy@medikahub.id', 'Medika#2026', 'Medika#2026');

    // -------------------------------------------------------------
    // Assert
    // -------------------------------------------------------------
    assert.strictEqual(result.status, 'SUCCESS');
    // Verifikasi spy merekam pemanggilan
    assert.strictEqual(spySendWelcome.mock.callCount(), 1);
    assert.strictEqual(spySendWelcome.mock.calls[0].arguments[0], 'pasien.spy@medikahub.id');
    assert.strictEqual(spySendWelcome.mock.calls[0].arguments[1], 'Riska Deva');
    // Verifikasi bahwa implementasi asli tetap mengembalikan nilai yang valid
    const returnVal = spySendWelcome.mock.calls[0].result;
    assert.strictEqual(returnVal.success, true);
    assert.strictEqual(returnVal.recipient, 'pasien.spy@medikahub.id');
  });
});
