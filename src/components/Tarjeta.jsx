export default function Tarjeta({ emoji, titulo, texto }) {
  return (
    <div className="tarjeta">
      <div className="tarjeta-emoji">{emoji}</div>
      <h3>{titulo}</h3>
      <p>{texto}</p>
    </div>
  )
}
