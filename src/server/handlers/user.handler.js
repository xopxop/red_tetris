function userHandler(io, client, userService) {
  // not used for now
  const getUsers = (cb) => {
    try {
      const users = userService.getAllUsers();
      cb({ status: 'success', data: users });
    } catch (e) {
      console.error(e);
      cb({ status: 'error', message: e.message });
    }
  }

  // not used for now
  const getUser = (userId, cb) => {
    console.log("getUser fnc called");
    try {
      const user = userService.getUser(userId);
      cb({ status: 'success', data: user });
    } catch (e) {
      console.error(e);
      cb({ status: 'error', message: e.message });
    }
  }

  const createUser = (username, cb) => {
    try {
      const userId = userService.createUser(username);
      cb({ status: 'success', data: userId });
    } catch (e) {
      console.error(e);
      cb({ status: 'error', message: e.message });
    }
  }

  const deleteUser = (userId, cb) => {
    try {
      userService.deleteUser(userId);
      cb({ status: 'success' });
    } catch (e) {
      console.error(e);
      cb({ status: 'error', message: e.message });
    }
  }

  client.on("user:getUsers", getUsers);
  client.on("user:getUser", getUser);
  client.on("user:createUser", createUser);
  client.on("user:deleteUser", deleteUser);
}

export default userHandler;

