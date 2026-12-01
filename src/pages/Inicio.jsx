import Tarjeta from '../components/Tarjeta'

export default function Inicio() {
  return (
    <section>
      <h2>¡Bienvenido a la Navidad!</h2>
      <p>
        La Navidad es época de unión, alegría y compartir en familia. Recorre
        nuestro sitio para ver imágenes, armar tu lista de deseos y contar los
        días que faltan para el 25 de diciembre.
      </p>
      <div className="fila-tarjetas">
        <Tarjeta
          emoji="🎁"
          titulo="Regalos"
          texto="Los regalos son una forma de mostrar cariño a las personas que queremos."
        />
        <Tarjeta
          emoji="🌟"
          titulo="Tradiciones"
          texto="Armar el pesebre, el árbol y cenar juntos son tradiciones que nos unen."
        />
      </div>
    </section>
  )
}
