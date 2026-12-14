import { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './LikeButton.module.css';

export default function LikeButton({ initialCount = 0 }) {
  const [count, setCount] = useState(initialCount);
  const [liked, setLiked] = useState(false);

  function handleClick() {
    setCount(count + 1);
    setLiked(true);
  }

  return (
    <button
      type="button"
      className={`${styles.like} ${liked ? styles.liked : ''}`}
      onClick={handleClick}
    >
      <svg className={styles.heart} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-9.3-9.2C1.5 8 3.4 4.5 6.9 4.5c2.1 0 3.6 1.2 5.1 3 1.5-1.8 3-3 5.1-3 3.5 0 5.4 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" />
      </svg>
      <span>{count}</span>
    </button>
  );
}

LikeButton.propTypes = {
  initialCount: PropTypes.number,
};
