import * as style from './lobby-view-page.component.css';
import Main from './main.component.js';
import { useStore } from '../useStore.js';

function LobbyViewPage() {
  const { room } = useStore();
  const isThisUserHost = true;

  return (
    <div className={style["container"]}>
      {/*
      <header className="app-header">
        <Logo />
        <div className="profile">
          <span className="online-dot" />
          <strong>{username}</strong>
          <span>RATING 1,240</span>
          <button onClick={onLeave} aria-label="Leave lobby">
            <Icon name="logout" />
          </button>
        </div>
      </header>
      */}
      <Main room={room} isThisUserHost={isThisUserHost}/>
    </div>
  )
}

export default LobbyViewPage;
