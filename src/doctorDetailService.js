/**
 * FS-008: Peninjauan Modal Detail & Jadwal Dokter MedikaHub
 */

function getDoctorDetail(doctorId, doctorsList = []) {
  if (!doctorId || doctorId.trim() === '') {
    return { status: 'INVALID_ID', message: 'ID Dokter tidak valid.' };
  }

  const doctor = doctorsList.find(d => d.id.toLowerCase() === doctorId.trim().toLowerCase());
  if (!doctor) {
    return { status: 'DOCTOR_NOT_FOUND', message: 'Data dokter tidak ditemukan.' };
  }

  const hasValidSTR = Boolean(doctor.str && doctor.str.startsWith('STR-'));
  const hasValidSIP = Boolean(doctor.sip && doctor.sip.startsWith('SIP-'));

  return {
    status: 'SUCCESS',
    doctor: {
      id: doctor.id,
      name: doctor.name,
      spec: doctor.spec,
      hospital: doctor.hospital,
      kota: doctor.kota,
      rating: doctor.rating,
      reviews: doctor.reviews,
      bpjs: doctor.bpjs,
      str: doctor.str,
      sip: doctor.sip,
      isVerifiedIDI: hasValidSTR && hasValidSIP,
      scheduleCount: Array.isArray(doctor.schedule) ? doctor.schedule.length : 0,
      schedule: doctor.schedule || [],
      bio: doctor.bio || ''
    }
  };
}

module.exports = { getDoctorDetail };
