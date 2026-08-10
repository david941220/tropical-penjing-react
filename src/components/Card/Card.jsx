import "./Card.css";

function Card({ titulo, imagen, descripcion, onVerMas }) {
  return (
    <article className="card">

      <img src={imagen} alt={titulo} />

      <div className="card-content">

        <h3>{titulo}</h3>

        <p>{descripcion}</p>

        <button onClick={onVerMas}>
          Ver más
        </button>

      </div>

    </article>
  );
}

export default Card;