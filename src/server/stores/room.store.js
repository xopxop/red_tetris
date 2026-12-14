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

  getById(id) {
    return this.roomsMap.get(id) || null;
  }

  save(dto) {
    const key = dto.id;
    this.roomsMap.set(key, dto);
  }

  updateById(id, cb) {
    const dto = this.getById(id);
    cb(dto);
  }

  deleteById(id) {
    return this.roomsMap.delete(id);
  }
}

export default RoomStore;
