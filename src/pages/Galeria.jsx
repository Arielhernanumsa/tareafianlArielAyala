const fotos = [
  { src: '/img/1.svg', alt: 'Árbol de Navidad' },
  { src: '/img/2.svg', alt: 'Papá Noel' },
  { src: '/img/3.svg', alt: 'Muñeco de nieve' },
  { src: '/img/4.svg', alt: 'Regalos' },
  { src: '/img/5.svg', alt: 'Estrella' },
  { src: '/img/6.svg', alt: 'Campanas' },
]

export default function Galeria() {
  return (
    <section>
      <h2>Galería navideña</h2>
      <div className="grilla">
        {fotos.map((f) => (
          <img key={f.alt} src={f.src} alt={f.alt} title={f.alt} />
        ))}
      </div>
    </section>
  )
}
