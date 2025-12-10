import styles from './App.module.css'
import PropTypes from 'prop-types'

const Result = ({ value }) => (
    <div className={styles['result']}>
        {value}
    </div>
)

Result.propTypes = {
    value: PropTypes.string.isRequired,
}

Result.defaultProps = {
    value: "0",
}

export default Result