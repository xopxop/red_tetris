import { useState, createContext, useContext } from 'react'

const StoreContext = createContext(null);

const publicRoomTest = {
  id: "test-id",
  hostId: "hostId",
  privateRoom: false,
  maxPlayers: 4,
  players: [
    { name: "dthan", host: true },
    { name: "nova_77", host: false },
    { name: "pixelpunk", host: false }
  ],
}

const privateRoomTest = {
  id: "test-id",
  hostId: "hostId",
  code: "red-9x7k",
  privateRoom: true,
  maxPlayers: 4,
  players: [
    { name: "dthan", host: true },
    { name: "nova_77", host: false },
    { name: "pixelpunk", host: false }
  ],
}

//const roomTest = publicRoomTest;
const roomTest = privateRoomTest;

const StoreProvider = (({ children }) => {
  //const [username, setUsername] = useState(null);
  const [user, setUser] = useState(null);

  //const [room, setRoom] = useState(null);

  const [room, setRoom] = useState(roomTest);

  const service = {room, setRoom, user, setUser};

  return (
    <StoreContext.Provider value={service}>
      {children}
    </StoreContext.Provider>
  );
});

const useStore = () => useContext(StoreContext);

export { StoreProvider, useStore };
