import { io } from 'socket.io-client'
import { useEffect, useState, useCallback, useMemo, createContext, useContext } from 'react'

const SocketContext = createContext(null);

const SocketProvider = ({children}) => {
  const URL = "http://localhost:3000"
  const [connected, setConnected] = useState(false)
  const socket = useMemo(() => io(URL, { autoConnect: false }), []);

  useEffect(() => {
    function onConnect() {
      setConnected(true)
    }

    function onDisconnect() {
      setConnected(false);
    }

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect)
    };
  }, [])

  return (
    <SocketContext.Provider value={{ socket, connected }}>
      {children}
    </SocketContext.Provider>
  );
}

const useSocket = () => {
  const context = useContext(SocketContext);
  return context;
}

const useUserManagement = () => {
  const { socket } = useSocket();
  const createEvent = "user:create";
  const deleteEvent = "user:delete";

  const createUser = useCallback((username, cb) =>  {
    socket.emit(createEvent, username, cb)
  }, [socket]);
  const deleteUser = useCallback(cb => socket.emit(deleteEvent, cb), [socket]);

  return { createUser, deleteUser };
}

const useRoomManagement = () => {
  const { socket } = useSocket();
  const createEvent = "room:create";
  const joinEvent = "room:join";
  const guestReadyEvent = "room:guest:ready";
  const hostStartGameEvent = "room:host:startGame";
  const getRoomListEvent = "rooms:read";

  const createRoom = useCallback(cb => socket.emit(createEvent, cb), [socket]);
  const joinRoom = useCallback(cb => socket.emit(joinEvent, cb), [socket]);
  const guestReady = useCallback(cb => socket.emit(guestReadyEvent, cb), [socket]);
  const hostStartGame = useCallback(cb => socket.emit(hostStartGameEvent, cb), [socket]);
  const getRoomList = useCallback(cb => socket.emit(getRoomListEvent, cb), [socket]);
  return { createRoom, joinRoom, guestReady, hostStartGame, getRoomList };
};

export { SocketProvider, useSocket, useUserManagement, useRoomManagement };
