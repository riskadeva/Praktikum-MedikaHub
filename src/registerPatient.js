/**
 * Modul Registrasi Pasien MedikaHub (FS-002)
 * Unit Logika Bisnis untuk White-Box Testing & Unit Testing
 */

/**
 * Validasi dan pemrosesan pendaftaran akun pasien baru ke sistem MedikaHub.
 * @param {string} name - Nama lengkap pasien
 * @param {string} phone - Nomor telepon pasien
 * @param {string} email - Alamat email aktif
 * @param {string} pass - Kata sandi pendaftar
 * @param {string} pass2 - Konfirmasi kata sandi
 * @param {Array<Object>} existingUsers - Repositori daftar akun pasien yang telah terdaftar
 * @returns {{ status: string, message: string }} Objek status hasil registrasi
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

module.exports = { registerPatient };
