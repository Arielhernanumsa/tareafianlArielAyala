import { useState, useEffect } from 'react'

function diasFaltantes() {
  const hoy = new Date()
  let navidad = new Date(hoy.getFullYear(), 11, 25)
  if (hoy > navidad) navidad = new Date(hoy.getFullYear() + 1, 11, 25)
  return Math.ceil((navidad - hoy) / (1000 * 60 * 60 * 24))
}

export default function Cuenta() {
  const [dias, setDias] = useState(diasFaltantes())

  useEffect(() => {
    const t = setInterval(() => setDias(diasFaltantes()), 60000)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="text-center">
      <h2>Cuenta regresiva</h2>
      <p>Días que faltan para la Navidad:</p>
      <div className="contador">{dias}</div>
      <p>{dias <= 1 ? '🎅 ¡Ya casi llega Papá Noel!' : '⏳ ¡Falta poco!'}</p>
    </section>
  )
}
