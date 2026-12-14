import { useState } from 'react';
import PropTypes from 'prop-types';
import Avatar from '../Avatar/Avatar.jsx';
import Button from '../Button/Button.jsx';
import styles from './CommentInput.module.css';

const MAX_LENGTH = 500;

export default function CommentInput({ placeholder = 'Напишите комментарий', onSubmit }) {
  const [text, setText] = useState('');
  const trimmed = text.trim();

  function handleSubmit(event) {
    event.preventDefault();
    if (!trimmed) return;
    onSubmit(trimmed);
    setText('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Avatar size={36} />
      <div className={styles.field}>
        <textarea
          className={styles.input}
          value={text}
          placeholder={placeholder}
          maxLength={MAX_LENGTH}
          rows={3}
          onChange={(event) => setText(event.target.value)}
        />
        <div className={styles.actions}>
          <span className={styles.counter}>
            {text.length} / {MAX_LENGTH}
          </span>
          <Button type="submit" disabled={!trimmed}>
            Отправить
          </Button>
        </div>
      </div>
    </form>
  );
}

CommentInput.propTypes = {
  placeholder: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
};
