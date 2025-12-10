import styles from './Button.module.css'
import PropTypes from 'prop-types'

const Button = ({ text, clickHandler }) => {
    console.log("Renderización de Result", text)
    return (
        <button className={styles['type']} onClick={() => {
            console.log("onClick en el button")
            clickHandler(text)
        }}>
            <span>{text}</span>
        </button>
    )
}

Button.propTypes = {
    value: PropTypes.string.isRequired,
}

export default Button