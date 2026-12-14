function ArenaBroadcaster(io) {
  const update = (data) => {
    io.emit("arena:update", data);
  }

  return { update };
}

function LobbyBroadcaster(io) {
  const readyChanged = (roomId, userId, readyState) => {
    io.to(roomId).emit("lobby:readyChanged", { userId, readyState });
  };

  const playerLeft = (roomId, userId) => {
    io.to(roomId).emit("lobby:playerLeft", userId);
  };

  const update = (roomId, data) => {
    io.to(roomId).emit("lobby:update", data);
  }

  return { update };
}


function roomHandler(io, client, roomService, broadcaster) {
  const getSimplifiedRoomList = (cb) => {
    try {
      const rooms = roomService.getSimplifiedRoomList();
      cb({ status: 'success', data: rooms });
    } catch (e) {
      console.error(e);
      cb({ status: 'error', message: e.message });
    }
  }

  const createRoom = (data, callback) => {
    try {
      const room = roomService.createRoom(data);
      callback({ status: 'success', data: room });
      const simplifiedRoom = {...room, players: 0};
      broadcaster.arenaview.update(simplifiedRoom, 1);
    } catch (e) {
      console.error(e);
      callback({ status: 'error', message: e.message });
    }
  }

  const joinRoom = (roomId, user, cb) => {
    try {
      const updatedRoom = roomService.joinRoom(roomId, user);
      cb({ status: 'success', data: updatedRoom });
      broadcaster.lobbyview.update(updatedRoom);
      const simplifiedRoom = {...updatedRoom, players: updatedRoom.players.length};
      broadcaster.arenaview.update(simplifiedRoom, 0);
    } catch (e) {
      console.error(e);
      cb({ status: 'error', message: e.message });
    }
  }

  const leaveRoom = (roomId, user, cb) => {
    try {
      const updatedRoom = roomService.leaveRoom(roomId, user);
      cb({ status: 'success' });
      if (updatedRoom) {
        boardcaster.lobbyview.update(updatedRoom);
        const simplifiedRoom = {...updatedRoom, players: updatedRoom.players.length};
        boardcaster.arenaview.update(simplifiedRoom, 0);
      } else {
        boardcaster.arenaview.update(roomId, -1);
      }
    } catch (e) {
      console.error(e);
      cb({ status: 'error', message: e.message});
    }
  }

  const setReady = (roomId, user, cb) => {
  }

  client.on("arena:getRoomList", getSimplifiedRoomList);
  client.on("arena:createRoom", createRoom);
  client.on("arena:joinRoom", joinRoom);
  client.on("lobby:leaveRoom", leaveRoom);
  client.on("lobby:ready");
}

// user get room list
// user create room
// user click ready
// user start the game

export default roomHandler;
