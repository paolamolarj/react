import "./Card.css"

interface Props{
    imagen: string,
    nombre: string,
    estado: string
}


export function Card({ nombre, imagen, estado }:Props) {
  return (
    <article className="card">
      <img className="card__img" src={imagen} alt={nombre} />

      <div className="card__content">
        <h3 className="card__name">{nombre}</h3>

        <span className={`badge badge--${estado}`}>
          <span className="dot" />
          {estado}
        </span>
      </div>
    </article>
  )
}
export default Card
