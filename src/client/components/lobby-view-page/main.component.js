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

function Main({ room, isThisUserHost }) {
  const [copied, setCopied] = useState(false)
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

        {room.privateRoom && (
          <div className={style["room-code"]}>
            <span>ROOM CODE</span>
            <button onClick={copyRoom}>
              {room.code}
              {copied ? (<CheckIcon/>) : (<CopyIcon/>) }
            </button>
          </div>
        )}
      </div>
      <LobbyPanel players={room.players} maxPlayers={room.maxPlayers} />
      <LobbyActions isHost={isThisUserHost} />
    
    </div>
  );
}

export default Main;
