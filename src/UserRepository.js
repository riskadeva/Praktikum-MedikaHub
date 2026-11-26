/**
 * Interface / Base User Repository untuk MedikaHub
 */
class UserRepository {
  constructor() {
    this.storageKey = 'medikahub_users';
  }

  save(user) {
    // Pada implementasi produksi, data disimpan ke localStorage browser atau API backend
    throw new Error('Metode save() harus diimplementasikan oleh subclass atau test double.');
  }

  findByEmail(email) {
    throw new Error('Metode findByEmail() harus diimplementasikan oleh subclass atau test double.');
  }

  getAll() {
    throw new Error('Metode getAll() harus diimplementasikan oleh subclass atau test double.');
  }
}

/**
 * Fake In-Memory User Repository (Test Double: Fake)
 * Menyimpan data pengguna dalam memori array tanpa membutuhkan browser/database fisik.
 */
class FakeUserRepository extends UserRepository {
  constructor(initialUsers = []) {
    super();
    this.users = [...initialUsers];
  }

  save(user) {
    this.users.push(user);
    return true;
  }

  findByEmail(email) {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  }

  getAll() {
    return this.users;
  }
}

module.exports = { UserRepository, FakeUserRepository };
