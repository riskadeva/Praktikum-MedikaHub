/**
 * FS-003: Lupa Password & Reset Sandi MedikaHub
 */

function requestPasswordReset(email, users = [], newPass = null) {
  if (!email || email.trim() === '') {
    return { status: 'INVALID_EMAIL_EMPTY', message: 'Email pemulihan wajib diisi.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return { status: 'INVALID_EMAIL_FORMAT', message: 'Format email tidak valid.' };
  }

  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) {
    return { status: 'EMAIL_NOT_FOUND', message: 'Email tidak terdaftar dalam sistem MedikaHub.' };
  }

  // Jika menyertakan reset sandi baru
  if (newPass !== null) {
    if (newPass.length < 8) {
      return { status: 'INVALID_NEW_PASSWORD_LENGTH', message: 'Password baru minimal 8 karakter.' };
    }
    user.pass = newPass;
    return { status: 'RESET_SUCCESS', message: 'Password Anda berhasil diperbarui. Silakan login.' };
  }

  // Permintaan kode OTP / tautan reset
  return {
    status: 'OTP_SENT',
    message: 'Tautan reset dan kode OTP 6-digit telah dikirim ke email Anda.',
    otp: '123456'
  };
}

module.exports = { requestPasswordReset };
