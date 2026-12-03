import * as style from './lobby-actions.component.css';
import { CheckIcon, PlayIcon } from '../../ui/icon.component.js';
import useSocket from '../../useSocket.js';

function GuestActionButton() {
  const [ready, setReady] = useState(false);

  return (
    <button
      className={ready ? style["secondary-button"] : style["primary-button"]}
      onClick={() => setReady(!ready)}
    >
      {ready ? "CANCEL READY" : "READY UP"} <CheckIcon />
    </button>
  );
}

function HostActionButton({ allPlayersReady, onBattle }) {
  return (
    <button
      className={style["launch-button"]}
      onClick={onBattle}
      disabled={!allPlayersReady}
    >
      <PlayIcon /> START BATTLE
    </button>
  );
}

function LobbyActions({ isHost, canStart }) {
  const [ready, setReady] = useState(false)

  return (
    <div className={style["lobby-actions"]}>
      <div>
        <span className={`${style["ready-light"]} ${ready ? style["active"] : ""}`} />
        <p>
          <strong>{ready ? "YOU ARE READY" : "NOT READY"}</strong>
          <small>
            {ready
              ? "Waiting for the host to launch"
              : "Lock in when you are set"}
          </small>
        </p>
      </div>
      <button
        className={ready ? style["secondary-button"] : style["primary-button"]}
        onClick={() => setReady(!ready)}
      >
        {ready ? "CANCEL READY" : "READY UP"} <CheckIcon />
      </button>
      {(isHost && canStart) && (
        <button
          className={style["launch-button"]}
          onClick={onBattle}
          disabled={!ready}
        >
          <PlayIcon /> START BATTLE
        </button>
      )}
    </div>
  );
}

export default LobbyActions;
