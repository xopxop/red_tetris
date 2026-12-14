import * as style from './home-view-page.component.css';
import Header from './header.component.js';
import Footer from './footer.component.js';
import Main from './main.component.js';
import { useStore } from '../useStore.js';

function HomeViewPage({ onNextPage }) {
  const { setUser } = useStore();

  const onUserCreate = (username, userId) => {
    setUser({ username, userId });
    onNextPage();
  }

  return (
    <div className={style["page"]}>
      <div className={`${style["ambient"]} ${style["ambient-one"]}`} />
      <div className={`${style["ambient"]} ${style["ambient-two"]}`} />
      <Header />
      <Main onUserCreate={onUserCreate} />
      <Footer />
    </div>
  );
}

export default HomeViewPage;
