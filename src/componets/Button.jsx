import './Button.css'

function Button({buttonText, disabled = false, className, type, onClickFunction}){
    return(
        <button
            type={type}
            disabled={disabled}
            className={`basic-button ${className}`}
            onClick={onClickFunction}>
            {buttonText}
        </button>
    )
}

export default Button