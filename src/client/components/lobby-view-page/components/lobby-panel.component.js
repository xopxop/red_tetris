import * as style from './lobby-panel.component.css';
import { CheckIcon } from '../../ui/icon.component.js';

function PlayerRow({ player }) {
  return (
    <div className={style["row"]}>
      <div className={style["avatar"]} style={{ "--avatar": player.color }}>
        {player.name.slice(0, 2).toUpperCase()}
      </div>
      <div className={style["name"]}>
        <strong>{player.name}</strong>
      </div>
      {player.tag && (
        <span className={`${style["tag"]} ${player.tag === "HOST" ? style["host"] : ""}`}>
          {player.tag === "READY" && (<CheckIcon size={13} />)}
            {player.tag}
        </span>
      )}
    </div>
  );
}

function EmptyRow() {
  return (
    <div className={`${style["row"]} ${style["empty"]}`}>
      <div className={style["avatar"]}>?</div>
      <div className={style["name"]}>
        <strong>Waiting for player...</strong>
      </div>
    </div>
  );
}

function LobbyPanel({players, maxPlayers}) {
  return (
    <div className={style["container"]}>
      <div className={style["title"]}>
        <span>PLAYERS</span>
        <small>{players.length} / {maxPlayers}</small>
      </div>
      <div className={style["list"]}>
        {players.map((player) => (<PlayerRow player={player} key={player.name} />))}
        {maxPlayers - players.length > 0 &&
          Array.from({ length: maxPlayers - players.length}, (_, index) => (
            <EmptyRow key={index}/>
          ))
        }
      </div>
      <p className={style["note"]}>
        Share the room code to invite another player.
      </p>
    </div>
  );
}

export default LobbyPanel;
