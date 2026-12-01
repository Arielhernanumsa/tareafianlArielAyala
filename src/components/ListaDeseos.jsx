import { useState } from 'react'

export default function ListaDeseos() {
  const [texto, setTexto] = useState('')
  const [deseos, setDeseos] = useState(['Una bicicleta', 'Un libro'])

  const agregar = () => {
    if (texto.trim() === '') return
    setDeseos([...deseos, texto.trim()])
    setTexto('')
  }

  const quitar = (indice) => {
    setDeseos(deseos.filter((_, i) => i !== indice))
  }

  return (
    <div className="deseos">
      <div className="d-flex gap-2 mb-3">
        <input
          className="form-control"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe un regalo que quieres..."
        />
        <button className="btn btn-danger" onClick={agregar}>Agregar</button>
      </div>
      <p>Total de deseos: <strong>{deseos.length}</strong></p>
      <ul className="list-group">
        {deseos.map((d, i) => (
          <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
            🎁 {d}
            <button className="btn btn-sm btn-outline-secondary" onClick={() => quitar(i)}>Quitar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
