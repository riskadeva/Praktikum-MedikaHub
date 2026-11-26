const { registerPatient } = require('./registerPatient');

/**
 * Service orchestrator untuk registrasi pasien MedikaHub
 * Mengintegrasikan dependensi repositori, layanan notifikasi, dan logger/audit
 */
class PatientRegistrationService {
  /**
   * @param {Object} userRepository - Repositori penyimpanan user
   * @param {Object} notificationService - Layanan pengiriman notifikasi/toast
   * @param {Object} auditLogger - Layanan logging/audit (opsional, dapat berupa Dummy)
   * @param {Object} emailValidator - Layanan validator pihak ketiga (opsional, dapat di-Stub)
   */
  constructor(userRepository, notificationService, auditLogger = null, emailValidator = null) {
    this.userRepo = userRepository;
    this.notifier = notificationService;
    this.logger = auditLogger;
    this.emailValidator = emailValidator;
  }

  register(name, phone, email, pass, pass2) {
    // Jika ada stub/validator eksternal
    if (this.emailValidator && !this.emailValidator.isValid(email)) {
      return { status: 'INVALID_EMAIL', message: 'Format email tidak valid.' };
    }

    const existingUsers = this.userRepo ? this.userRepo.getAll() : [];
    const result = registerPatient(name, phone, email, pass, pass2, existingUsers);

    if (result.status === 'SUCCESS') {
      if (this.notifier && typeof this.notifier.sendWelcome === 'function') {
        this.notifier.sendWelcome(email, name);
      }
    }

    return result;
  }
}

module.exports = { PatientRegistrationService };
