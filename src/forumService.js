/**
 * FS-006: Pengajuan Pertanyaan Forum Diskusi Kesehatan
 */

function submitForumQuestion({ title, body, cat, user }, existingQuestions = []) {
  if (!title || title.trim() === '') {
    return { status: 'INVALID_TITLE', message: 'Judul pertanyaan wajib diisi.' };
  }
  if (!body || body.trim() === '') {
    return { status: 'INVALID_BODY', message: 'Detail pertanyaan wajib diisi.' };
  }
  if (title.trim().length < 5) {
    return { status: 'INVALID_TITLE_LENGTH', message: 'Judul pertanyaan minimal 5 karakter.' };
  }
  if (!cat || cat.trim() === '') {
    return { status: 'INVALID_CATEGORY', message: 'Kategori spesialisasi wajib dipilih.' };
  }

  const newQuestion = {
    id: Date.now(),
    title: title.trim(),
    body: body.trim(),
    cat: cat.trim(),
    user: user || 'Anonim',
    status: 'Menunggu',
    createdAt: new Date().toISOString()
  };

  existingQuestions.push(newQuestion);

  return {
    status: 'SUCCESS',
    message: 'Pertanyaan Anda berhasil diajukan ke forum dokter!',
    data: newQuestion
  };
}

module.exports = { submitForumQuestion };
