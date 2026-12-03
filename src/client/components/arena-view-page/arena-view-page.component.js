import * as style from './arena-view-page.component.css';
import Header from './header.component.js';
import Main from './main.component.js';
import { useStore } from '../useStore.js';

function ArenaViewPage({ onNextPage, onPreviousPage }) {
  const { username, setUsername, setRoom } = useStore();
  const onJoinRoom = (room) => {
    setRoom(room);
    onNextPage();
  }

  const onLogOut = () => {
    setUsername(null);
    onPreviousPage();
  }

  return (
    <div className={style["container"]}>
      <Header username={username} onLogOut={onLogOut} />
      <Main onJoinRoom={onJoinRoom}/>
    </div>
  );
}

export default ArenaViewPage;
