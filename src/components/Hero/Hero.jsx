import "./Hero.css";
import heroImage from "../../assets/images/hero/hero-principal.png";

function Hero() {
  return (
    <section
      id="inicio"
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >

      <div className="hero-content">

        <h1>Tropical Penjing</h1>

        <p>
          El arte de la naturaleza en miniatura.
        </p>

        <button>
          Explorar colección
        </button>

      </div>

    </section>
  );
}

export default Hero;