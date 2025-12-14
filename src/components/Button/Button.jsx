import PropTypes from 'prop-types'

const Button = ({ text, clickHandler }) => (
    <button className="button" onClick={() => clickHandler(text)}>
        <span>{text}</span>
    </button>
)

Button.propTypes = {
    type: PropTypes.string,
    text: PropTypes.string.isRequired,
    clickHandler: PropTypes.func.isRequired,
}

export default Button