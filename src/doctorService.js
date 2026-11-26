/**
 * FS-004: Pencarian & Filter Dokter MedikaHub
 */

function filterDoctors(doctors = [], filters = {}) {
  const { spec, kota, bpjs, sortBy } = filters;
  let result = [...doctors];

  if (spec && spec.trim() !== '') {
    result = result.filter(d => d.spec.toLowerCase() === spec.trim().toLowerCase());
  }

  if (kota && kota.trim() !== '') {
    result = result.filter(d => d.kota.toLowerCase() === kota.trim().toLowerCase());
  }

  if (bpjs === true) {
    result = result.filter(d => d.bpjs === true);
  }

  if (sortBy) {
    if (sortBy.includes('Rating')) {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy.includes('Ulasan')) {
      result.sort((a, b) => b.reviews - a.reviews);
    } else if (sortBy.includes('Nama') || sortBy.includes('A-Z')) {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
  }

  return {
    count: result.length,
    data: result
  };
}

module.exports = { filterDoctors };
