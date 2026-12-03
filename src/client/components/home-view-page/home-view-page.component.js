import * as style from './home-view-page.component.css';
import Header from './header.component.js';
import Footer from './footer.component.js';
import Main from './main.component.js';
import { useStore } from '../useStore.js';

function HomeViewPage({ onNextPage }) {
  const { setUsername } = useStore();

  const onUserCreate = (username) => {
    setUsername(username);
    onNextPage();
  }

  return (
    <div className={style["page"]}>
      <div className={`${style["ambient"]} ${style["ambient-one"]}`} />
      <div className={`${style["ambient"]} ${style["ambient-two"]}`} />
      <Header />
      <Main onUsernameCreate={onUserCreate} />
      <Footer />
    </div>
  );
}

export default HomeViewPage;
