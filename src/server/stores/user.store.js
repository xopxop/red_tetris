// User DTO
// id: GUID
// username: string
//
// key: value
// id: userDTO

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

  save(dto) {
    const key = dto.id;
    this.usersMap.set(key, dto);
  }

  deleteById(key) {
    return this.usersMap.delete(key);
  }
}

export default UserStore;
