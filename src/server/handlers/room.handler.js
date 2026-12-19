import { LobbyEvent, ArenaEvent } from './event.enum.js';

class Boardcaster {
  contructor(serverSocket) {}

  arena(event, data) {
    serverSocket.emit(event, data);
  }

  lobby(roomId, event, data) {
    serverSocket.to(roomId).emit(event, data);
  }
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
      broadcaster.arena(ArenaEvent.RoomAdd, {...room, players: 0});
    } catch (e) {
      console.error(e);
      callback({ status: 'error', message: e.message });
    }
  }

  const joinRoom = (roomId, user, cb) => {
    try {
      const updatedRoom = roomService.joinRoom(roomId, user);
      cb({ status: 'success', data: updatedRoom });
      // return the user instead
      const newPlayer = {};
      broadcaster.lobby(roomId, LobbyEvent.PlayerJoin, newPlayer);
      broadcaster.arena(Arena.Update, { room });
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
  client.on("lobby:ready", setReady);
}

// user get room list
// user create room
// user click ready
// user start the game

export default roomHandler;
