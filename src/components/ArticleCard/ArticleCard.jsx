import PropTypes from 'prop-types';
import Avatar from '../Avatar/Avatar.jsx';
import LikeButton from '../LikeButton/LikeButton.jsx';
import commentIcon from '../../assets/comment.svg';
import styles from './ArticleCard.module.css';

export default function ArticleCard({ title, author, date, previewText, imageUrl, tags = [], likes = 0, comments = 0 }) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={imageUrl} />
      <div className={styles.body}>
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag} className={styles.tag}>{tag}</li>
          ))}
        </ul>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.preview}>{previewText}</p>
        <div className={styles.meta}>
          <Avatar size={28} />
          <span className={styles.author}>{author}</span>
          <span className={styles.date}>{date}</span>
        </div>
      </div>
      <footer className={styles.footer}>
        <LikeButton initialCount={likes} />
        <span className={styles.comments}>
          <img src={commentIcon} alt="" />
          {comments}
        </span>
      </footer>
    </article>
  );
}

ArticleCard.propTypes = {
  title: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  previewText: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  tags: PropTypes.arrayOf(PropTypes.string),
  likes: PropTypes.number,
  comments: PropTypes.number,
};
