/**
 * FS-001: Autentikasi / Login Pasien MedikaHub
 */

function loginPatient(email, pass, users = []) {
  if (!email && !pass) {
    return { status: 'INVALID_EMPTY', message: 'Email dan password wajib diisi.' };
  }
  if (!email) {
    return { status: 'INVALID_EMAIL_EMPTY', message: 'Email wajib diisi.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'INVALID_EMAIL_FORMAT', message: 'Format email tidak valid.' };
  }
  if (!pass) {
    return { status: 'INVALID_PASSWORD_EMPTY', message: 'Password wajib diisi.' };
  }

  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user) {
    return { status: 'USER_NOT_FOUND', message: 'Akun dengan email ini tidak ditemukan.' };
  }
  if (user.pass !== pass) {
    return { status: 'WRONG_PASSWORD', message: 'Password yang Anda masukkan salah.' };
  }

  return {
    status: 'SUCCESS',
    message: 'Login berhasil! Selamat datang di MedikaHub.',
    user: { name: user.name, email: user.email, phone: user.phone }
  };
}

module.exports = { loginPatient };
