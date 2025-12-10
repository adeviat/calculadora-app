import styles from './Button.module.css'
import PropTypes from 'prop-types'

const Button = ({ text, clickHandler }) => (
    <button className={styles['type']} onClick={() => clickHandler(text)}>
        <span>{text}</span>
    </button>
)

Button.propTypes = {
    type: PropTypes.string,
    text: PropTypes.string.isRequired,
    clickHandler: PropTypes.func.isRequired,
}

export default Button