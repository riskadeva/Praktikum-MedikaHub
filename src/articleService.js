/**
 * FS-005: Eksplorasi & Filter Info Penyakit (Artikel Edukasi Kesehatan)
 */

function filterArticles(articles = [], { category = '', query = '' } = {}) {
  let result = [...articles];

  if (category && category.trim() !== '' && category.toLowerCase() !== 'semua') {
    result = result.filter(a => a.cat.toLowerCase() === category.trim().toLowerCase());
  }

  if (query && query.trim() !== '') {
    const q = query.trim().toLowerCase();
    result = result.filter(a =>
      (a.title && a.title.toLowerCase().includes(q)) ||
      (a.cat && a.cat.toLowerCase().includes(q)) ||
      (a.preview && a.preview.toLowerCase().includes(q)) ||
      (Array.isArray(a.tags) && a.tags.some(t => t.toLowerCase().includes(q)))
    );
  }

  return {
    count: result.length,
    articles: result
  };
}

module.exports = { filterArticles };
