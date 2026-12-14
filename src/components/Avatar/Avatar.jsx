import PropTypes from 'prop-types';
import placeholder from '../../assets/avatar.svg';
import styles from './Avatar.module.css';

export default function Avatar({ src, size = 32 }) {
  return <img className={styles.avatar} src={src || placeholder} width={size} height={size} />;
}

Avatar.propTypes = {
  src: PropTypes.string,
  size: PropTypes.number,
};
