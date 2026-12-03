import * as style from './room-browser-card.component.css';
import { useState, useEffect } from 'react';
import { UserIcon, ArrowIcon } from '../../ui/icon.component.js';
import { Button } from '../../ui/button.component.js';
import { useRoomManagement } from '../../useSocket.js';

function HeaderRow({ roomCount }) {
  return (
    <div className={style["header-row-container"]}>
      <div>
        <span>OPEN LOBBIES</span>
        <small>LIVE NOW</small>
      </div>
      <i>
        <span />{roomCount} ROOMS FOUND
      </i>
    </div>
  );
}

function RoomList({ rooms, onRoomSelected }) {
  return (
    <div className={style["room-list-container"]}>
      {rooms.map((room, index) => (
        <div
          className={style["room-row"]}
          key={index}
        >
          <span className={style["room-signal"]}>
            <i />
            <i />
            <i />
          </span>
          <span className={style["room-detail"]}>
            <strong>{room.name}</strong>
            <small>{room.code}</small>
          </span>
          <span className={style["room-count"]}>
            <UserIcon size={14} />
            {room.players} / 6
          </span>
          <span className={style["room-ping"]}>{room.ping} MS</span>
          <Button onClick={onRoomSelected(index)}>
            JOIN
          </Button>
        </div>
      ))}
    </div>
  );
}

function RoomBrowserCard({ onJoinRoom }) {
  const [roomCode, setRoomCode] = useState("")
  const [rooms, setRooms] = useState([]);
  
  const { getRoomList } = useRoomManagement();

  useEffect(() => {
    const handleRoomAdd = (newRoom) => setRooms(prev => [...prev, newRoom]);
    getRoomList((res) => {
      if (res.status === 'success') {
        setRooms(res.data)
      } else {
        console.err("Failed to fetch room list:", res.message);
      }
    });

    // socket.on("rooms:add", handleRoomAdd);

    return () => {
      // socket.off("rooms:add", handleRoomAdd);
    };
  }, []);

  const handleRoomSelectionClicked = (index) => {
    const data = rooms[index];
    console.log(data);
  }

  const handleJoiningRoomByCode = (e) => {
    e.preventDefault();
  }

  return (
    <section className={`${style["card-container"]}`} >
      <HeaderRow roomCount={rooms.length} />
      <RoomList rooms={rooms} onRoomSelected={handleRoomSelectionClicked} />
      <form className={style["code-entry"]} onSubmit={handleJoiningRoomByCode}>
        <label htmlFor="room-code">HAVE AN INVITE CODE?</label>
        <div>
          <input
            id="room-code"
            value={roomCode}
            onChange={(event) => setRoomCode(event.target.value)}
            placeholder="ENTER ROOM CODE"
            maxLength={16}
          />
          <button type="submit" disabled={!roomCode.trim()}>
            JOIN ROOM <ArrowIcon size={16} />
          </button>
        </div>
      </form>
    </section>
  );
}

export default RoomBrowserCard;
