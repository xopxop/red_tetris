import * as style from './main.component.css';
import { useState } from 'react';
import { useUserManagement } from '../useSocket.js';
import { UserIcon, ArrowIcon } from '../ui/icon.component.js'

function Main({ onUserCreate }) {
  const { createUser } = useUserManagement();
  const [ username, setUsername] = useState("");

  const submit = (e) => {
    e.preventDefault();
    createUser(username, (r) => {
      if (r.status === 'success') {
        onUserCreate(username, r.data);
      } else {
        alert(r.message);
        console.log("Failed to create :", r.message)
      }
    });
  }

  return (
    <main>
      <div className={style["eyebrow"]}>
        <span>LIVE MULTIPLAYER</span>
      </div>
      <h1>
        DROP FAST.
        <br />
        <em>FIGHT BACK.</em>
      </h1>
      <p className={style["lead"]}>
        Classic blocks. Real opponents. Zero mercy.
        <br />
        Clear lines, send garbage, and own the grid.
      </p>
      <form
        className={style["join-card"]}
        onSubmit={(e) => submit(e)}
      >
        <label htmlFor="username">CHOOSE YOUR CALLSIGN</label>
        <div className={style["input-shell"]}>
          <UserIcon />
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            maxLength={16}
            autoFocus
          />
        </div>
        <button
          className={style["primary-button"]}
          type="submit"
        >
          ENTER THE ARENA <ArrowIcon />
        </button>
        <small>No account needed. Just blocks.</small>
      </form>
      <div className={style["stats-strip"]}>
        <div>
          <strong>2,847</strong>
          <span>PLAYERS ONLINE</span>
        </div>
        <div>
          <strong>412</strong>
          <span>BATTLES LIVE</span>
        </div>
        <div>
          <strong>58M</strong>
          <span>LINES CLEARED</span>
        </div>
      </div>  
    </main>
  );
}

export default Main;
