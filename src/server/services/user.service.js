import { generateUUID } from '../helpers/id.js';

class UserService {
  constructor(userStore) {
    this.userStore = userStore;
  }

  getAllUsers() {
    return this.userStore.getAll();
  }

  #validateUsername(username) {
    if (typeof username !== 'string')
      throw new Error("Invalid username: not a string!")
    
    const charCt = username.trim().length;
    if (charCt < 6)
      throw new Error("Invalid username: username too short!");
    if (charCt >= 10)
      throw new Error("Invalid username: username too long!");
  }

  createUser(username) {
    this.#validateUsername(username);
    const dto = { id: generateUUID, username: username.trim() };
    this.userStore.save(dto);
    return dto;
  }

  getUserById(id) {
    const user = this.userStore.getById(id);
    if (!user)
      throw new Error("User not found!");

    return user;
  }

  deleteUserById(id) {
    const result = this.userStore.deleteById(id);
    if (result === false)
      throw new Error("User not found!");
  }
}

export default UserService;

