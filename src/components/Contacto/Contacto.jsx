import "./Contacto.css";

function Contacto() {
  return (
    <section id="contacto" className="contacto">

      <h2>Contacto</h2>

      <p className="contacto-intro">
        ¿Tienes alguna pregunta sobre nuestros árboles y ejemplares?
        Comunícate con nosotros.
      </p>

      <div className="contacto-container">

        <div className="contacto-item">
          <h3>WhatsApp</h3>
          <p>Escríbenos directamente por WhatsApp.</p>

          <a
            href="https://wa.me/573013489951"
            target="_blank"
            rel="noopener noreferrer"
            className="contacto-boton"
          >
            Contactar por WhatsApp
          </a>
        </div>

        <div className="contacto-item">
          <h3>Teléfono</h3>
          <p>Comunícate con nosotros directamente.</p>

          <a
            href="tel:+573013489951"
            className="contacto-boton"
          >
            Llamar
          </a>
        </div>

      </div>

    </section>
  );
}

export default Contacto;