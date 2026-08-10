import "./Header.css";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        <h1>Tropical Penjing</h1>
        <p>El arte de la naturaleza en miniatura</p>
      </div>

      <nav className="nav">

        <a href="#inicio">Inicio</a>
        <a href="#">Catálogo</a>
        <a href="#nosotros">Nosotros</a>
        <a href="#herramientas">Conoce más</a>
        <a href="#contacto">Contacto</a>

      </nav>

    </header>
  );
}

export default Header;