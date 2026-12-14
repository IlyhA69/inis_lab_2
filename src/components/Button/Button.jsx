import PropTypes from 'prop-types';
import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', icon, type = 'button', disabled = false, onClick }) {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {icon && <img className={styles.icon} src={icon} alt="" />}
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'ghost']),
  icon: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
};
