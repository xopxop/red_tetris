import * as style from './header.component.css';
import { LogoutIcon } from '../ui/icon.component.js'
import Logo from '../ui/logo.component.js';

function Profile({ username, onLogOut }) {
  return (
    <div className={style["profile"]}>
      <span className={style["online-dot"]} />
      <strong>{username}</strong>
      <button
        aria-label="Log out"
        onClick={() => onLogOut()}
      >
        <LogoutIcon />
      </button>
    </div>
  );
}

function Header({ username, onLogOut }) {
  return (
    <header>
      <Logo />
      <Profile username={username} onLogOut={onLogOut} />
    </header>
  );
}

export default Header;
