const LobbyEvent = Object.freeze({
  PlayerJoin: 0,
  PlayerLeft: 1,
  PlayerEmitReadyState: 2,
});

const ArenaEvent = Object.freeze({
  RoomAdd: 0,
  RoomRemove: 1,
  RoomUpdate: 2,
});

export { LobbyEvent, ArenaEvent };
