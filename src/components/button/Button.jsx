import './Button.css'

function Button({ text, href = "#", className = "" }) {
  return (
    <a
      href={href}
      className={`button ${className}`}
    >
      {text}
    </a>
  )
}

export default Button
