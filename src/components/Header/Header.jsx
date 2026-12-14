import PropTypes from 'prop-types';
import logo from '../../assets/logo.svg';
import Button from '../Button/Button.jsx';
import styles from './Header.module.css';

export default function Header({ onPost }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <img src={logo} alt="Кадр" height={32} />
        <nav className={styles.nav}>
          <a href="#feed">Рецензии</a>
          <a href="#discussion">Обсуждение</a>
        </nav>
        <Button onClick={onPost}>Написать</Button>
      </div>
    </header>
  );
}

Header.propTypes = {
  onPost: PropTypes.func,
};
