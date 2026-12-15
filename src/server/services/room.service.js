import { generateUUID, generateShortId } from '../helpers/id.js';

// *** Main Room DTO
// id: GUID
// code: str | null (public room doesnt have room code)
// name: str
// isPublic: boolean
// maxPlayers: number
// players: array[player]
//// username: str
//// userId: str
//// isReady: boolean
//// isHost: boolean

class RoomService {
  constructor(roomStore) {
    this.roomStore = roomStore;
  }

  getSimplifiedRoomList() {
    const rooms = this.roomStore.getAll();
    return Array.from(rooms, (r) => ({...r, players: r.players.length}));
  }

  createRoom(data) {
    // need validate data
    const dto = {
      id: generateUUID(),
      name: data.roomName,
      code: !data.isPublicRoom ? generateShortId(6) : null,
      isPublic: data.isPublicRoom,
      maxPlayers: data.maxPlayers,
      players: []
    }

    this.roomStore.save(dto.id, dto);
    return dto;
  }

  joinRoom(roomId, user) {
    const room = this.roomStore.getById(roomId);
    if (!room)
      throw new Error("Room not found!");

    const alreadyInRoom = room.players.some(p => p.userId === user.id);
    if (alreadyInRoom)
      throw new Error("This player is already in the room!");

    const roomIsFull = room.players.length >= room.maxPlayers;
    if (roomIsFull)
      throw new Error("This room is already full!");

    const newPlayer = {
      username: user.username,
      userId: user.id,
      isHost: room.players.length === 0,
      isReady: false,
    };
    const newDto = {...room, players: [...room.players, newPlayer]};
    this.roomStore.save(roomId, newDto);
    return newDto;
  }

  leaveRoom(roomId, user) {
    const room = this.roomStore.getById(roomId);
    if (!room)
      throw new Error("Room not found");
    
    const leavingPlayer = room.players.find(p => p.userId === user.id);
    if (!leavingPlayer)
      throw new Error("This player is not in the room!");

    const remainingPlayers = room.players.filter(p => p.userId === user.id);
    if (remainingPlayers.length === 0) {
      this.roomStore.deleteById(roomId);
      return null;
    }

    if (leavingPlayer.isHost) {
      remainingPlayers[0].isHost = true;
    }

    const newDto = {...room, players: remainingPlayers};
    this.roomStore.save(roomId, newDto);
    return {
      room: newDto,
      hostChanged: this.leavingPlayer.isHost
    }
  }

  userToggleIsReady(roomId, user) {
    const room = this.roomStore.getById(roomId);
    if (!room)
      throw new Error("Room not found");

    const targetPlayer = room.players.find(p => p.userId === user.id);
    if (!targetPlayer)
      throw new Error("This player is not in the room!");

    const nextIsReadyValue = !targetPlayer.isReady;
    const updaterFunc = (roomDto) => {
      roomDto.players.map(p => p.userId === user.id ? {...p, isReady: nextIsReadyValue} : p)
    }
    this.roomStore.saveWithUpdaterFunc(roomId, updaterFunc);
    return nextIsReadyValue;
  }
}

export default RoomService;
