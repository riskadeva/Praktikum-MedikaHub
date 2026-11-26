/**
 * Notification Service untuk MedikaHub
 * Mengirimkan pesan notifikasi / toast sambutan pendaftaran
 */
class NotificationService {
  constructor(channel = 'toast') {
    this.channel = channel;
  }

  sendWelcome(email, name) {
    // Pada aplikasi web asli: memanggil showToast() dan memanipulasi DOM
    return {
      success: true,
      recipient: email,
      message: `Pendaftaran berhasil! Halo ${name}, silakan masuk dengan akun baru Anda.`
    };
  }
}

module.exports = { NotificationService };
