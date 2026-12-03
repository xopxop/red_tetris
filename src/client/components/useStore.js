import { useState, createContext, useContext } from 'react'

const StoreContext = createContext(null);

const StoreProvider = (({ children }) => {
  //const [username, setUsername] = useState(null);
  const [username, setUsername] = useState("dthan");
  const [room, setRoom] = useState(null);
  const service = {room, setRoom, username, setUsername};

  return (
    <StoreContext.Provider value={service}>
      {children}
    </StoreContext.Provider>
  );
});

const useStore = () => useContext(StoreContext);

export { StoreProvider, useStore };
