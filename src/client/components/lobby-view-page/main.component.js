import * as style from './main.component.css';
import { useState } from 'react';
import { CheckIcon, CopyIcon } from '../ui/icon.component.js';
import LobbyPanel from './components/lobby-panel.component.js';
import LobbyActions from './components/lobby-actions.component.js';

// Object of the room
// id: room id in the room store
// code: if there is code -> private, null or undefined -> public
// maxPlayers: max players in the room
// players: []

const roomTest = {
  id: "test-id",
  code: "RED-9X7K",
  maxPlayers: 4,
  players: [
    { name: "dthan", host: true },
    { name: "NOVA_77", host: false },
    { name: "PIXELPUNK", host: false }
  ],
}

function Main() {
  const onBattle = () => {}
  const username = "dthan";
  const room = {
    code: "RED-9X7K",
    isHost: true,
    maxPlayers: 4,
    privateRoom: false,
  }

  const [copied, setCopied] = useState(false)
  const players = [
    {
      name: username,
      tag: room.isHost ? "HOST" : ready ? "READY" : "",
      color: "#ff334f",
      ready: false,
    },
    {
      name: "NOVA_77",
      tag: room.isHost ? "READY" : "HOST",
      color: "#00e5ff",
      ready: true,
    },
    { name: "PIXELPUNK", tag: "READY", color: "#ff4f8b", ready: true },
    {
      name: "Waiting for player...",
      tag: "",
      color: "#4b5267",
      ready: false,
      empty: true,
    },
  ]

  const copyRoom = async () => {
    try {
      await navigator.clipboard.writeText(room.code)
    } catch {
      /* preview permissions may block clipboard */
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className={style["lobby-content"]}>
      <div className={style["section-heading"]}>
        <div>
          <div className={style["eyebrow"]}>
            <span>
              {room.privateRoom ? "PRIVATE" : "CASUAL"} • {room.maxPlayers}{" "}
              PLAYERS
            </span>
          </div>
          <h2>BATTLE LOBBY</h2>
          <p>Get ready. The match starts when everyone is locked in.</p>
        </div>
        <div className={style["room-code"]}>
          <span>ROOM CODE</span>
          <button onClick={copyRoom}>
            {room.code}
            {copied ? (<CheckIcon/>) : (<CopyIcon/>) }
          </button>
        </div>
      </div>
    
      <LobbyPanel players={roomTest.players} maxPlayers={room.maxPlayers} />
    {/* <LobbyActions players={players} /> */}
    
    </div>
  );
}

export default Main;
