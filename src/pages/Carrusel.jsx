import Carousel from 'react-bootstrap/Carousel'

const diapositivas = [
  { img: '/img/1.svg', titulo: 'El árbol de Navidad', texto: 'Luces y adornos para toda la familia.' },
  { img: '/img/2.svg', titulo: 'Papá Noel', texto: 'Llega con regalos para todos.' },
  { img: '/img/3.svg', titulo: 'Muñeco de nieve', texto: 'El mejor amigo del invierno.' },
]

export default function Carrusel() {
  return (
    <section>
      <h2>Carrusel navideño</h2>
      <Carousel>
        {diapositivas.map((d) => (
          <Carousel.Item key={d.titulo}>
            <img className="d-block w-100" src={d.img} alt={d.titulo} />
            <Carousel.Caption>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  )
}
