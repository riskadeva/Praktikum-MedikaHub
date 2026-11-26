/**
 * FS-007: Pendaftaran Agenda & Webinar Kesehatan MedikaHub
 */

function registerWebinar(webinarId, { nama, email, hp }, webinars = [], registeredList = []) {
  if (!nama || nama.trim() === '') {
    return { status: 'INVALID_NAME', message: 'Nama lengkap wajib diisi.' };
  }
  if (!email || email.trim() === '') {
    return { status: 'INVALID_EMAIL_EMPTY', message: 'Email wajib diisi.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return { status: 'INVALID_EMAIL_FORMAT', message: 'Format email tidak valid.' };
  }
  if (hp && !/^[0-9+\-\s]{9,15}$/.test(hp.trim())) {
    return { status: 'INVALID_PHONE_FORMAT', message: 'Format nomor HP tidak valid.' };
  }

  const webinar = webinars.find(w => w.id === webinarId);
  if (!webinar) {
    return { status: 'WEBINAR_NOT_FOUND', message: 'Agenda webinar tidak ditemukan.' };
  }

  if (webinar.daftar >= webinar.quota) {
    return { status: 'QUOTA_FULL', message: 'Maaf, kuota peserta webinar ini telah habis.' };
  }

  const isDuplicate = registeredList.some(r => r.webinarId === webinarId && r.email.toLowerCase() === email.trim().toLowerCase());
  if (isDuplicate) {
    return { status: 'DUPLICATE_REGISTRATION', message: 'Email Anda telah terdaftar untuk agenda ini.' };
  }

  const newReg = {
    webinarId,
    nama: nama.trim(),
    email: email.trim().toLowerCase(),
    hp: hp ? hp.trim() : '',
    registeredAt: new Date().toISOString()
  };

  registeredList.push(newReg);
  webinar.daftar += 1;

  return {
    status: 'SUCCESS',
    message: 'Pendaftaran webinar berhasil! Tautan sesi telah dikirim ke email.',
    registration: newReg
  };
}

module.exports = { registerWebinar };
