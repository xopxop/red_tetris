// Room DTO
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
//
// key: value
// id: roomDTO

class RoomStore {
  constructor() {
    this.roomsMap = new Map()
  }

  getAll() {
    return Array.from(this.roomsMap.values());
  }

  getById(key) {
    return this.roomsMap.get(key) || null;
  }

  save(dto) {
    const key = dto.id;
    this.roomsMap.set(key, dto);
  }

  updateByIdWithUpdater(key, cb) {
    const dto = this.getById(key);
    cb(dto);
  }

  deleteById(key) {
    return this.roomsMap.delete(key);
  }
}

export default RoomStore;
