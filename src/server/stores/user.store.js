// User DTO
// userId: GUID
// username: string
//
// key: value
// userId: userDTO

class UserStore {
  constructor() {
    this.usersMap = new Map();
  }

  getAll() {
    return Array.from(this.usersMap.values());
  }

  getById(key) {
    return this.usersMap.get(key) || null;
  }

  save(user) {
    const key = user.userId;
    const value = user;
    this.usersMap.set(key, value)
    return key;
  }

  deleteById(key) {
    return this.usersMap.delete(key);
  }
}

export default UserStore;
