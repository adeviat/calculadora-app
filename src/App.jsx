import styles from './App.module.css'
import Button from './components/Button/Button'
import Result from './components/Result/Result'


// Función Flecha o Arrow Function
const App = () => {

    const clickHandlerFunction = text => {
        console.log("Button.clickHandler", text)
    }

    console.log("Renderización de APP")
    return (
        <main className={styles['react-calculator']}>
            <h1> Calculadora APP </h1>

            <Result value={"10"}/>

            <div className={styles['numbers']}>
                <Button text={"1"} clickHandler={clickHandlerFunction} />
                <button>2</button>
                <button>3</button>
                <button>4</button>
                <button>5</button>
                <button>6</button>
                <button>7</button>
                <button>8</button>
                <button>9</button>
                <button>0</button>
            </div>

            <div className={styles['functions']}>
                <button>clear</button>
                <button>remove</button>
            </div>

            <div className={styles['math-operations']}>
                <button>+</button>
                <button>/</button>
                <button>*</button>
                <button>-</button>
                <button>=</button>
            </div>
        </main>
)}

export default App