import { useState } from "react";
import "./Catalogo.css";
import Card from "../Card/Card";

import pinoNegro from "../../assets/images/Catalogo/pino-negro.jpg";
import ficus from "../../assets/images/Catalogo/ficus.jpg";
import pinoEstrella from "../../assets/images/Catalogo/pino-estrella.jpg";
import guayaboJaboticaba from "../../assets/images/Catalogo/guayabo-jaboticaba.jpg";
import carbonero from "../../assets/images/Catalogo/carbonero.jpg";

import pinoNegro01 from "../../assets/images/Catalogo/Ejemplares/pnegro-1.jpg";
import pinoNegro02 from "../../assets/images/Catalogo/Ejemplares/pnegro-2.jpg";

import ficus01 from "../../assets/images/Catalogo/Ejemplares/ficus-1.jpg";
import ficus02 from "../../assets/images/Catalogo/Ejemplares/ficus-2.jpg";

import pinoEstrella01 from "../../assets/images/Catalogo/Ejemplares/pestrella-1.jpg";
import pinoEstrella02 from "../../assets/images/Catalogo/Ejemplares/pestrella-2.jpg";

import guayaboJaboticaba01 from "../../assets/images/Catalogo/Ejemplares/jaboticaba-1.jpg";
import guayaboJaboticaba02 from "../../assets/images/Catalogo/Ejemplares/jaboticaba-2.jpg";

import carbonero01 from "../../assets/images/Catalogo/Ejemplares/carbonero-1.jpg";
import carbonero02 from "../../assets/images/Catalogo/Ejemplares/carbonero-2.jpg";

const arboles = [
  {
    titulo: "Pino Negro",
    imagen: pinoNegro,
    descripcion: "Ideal para estilos verticales.",
    ejemplares: [
      {
        nombre: "Pino Negro #01",
        imagen: pinoNegro01,
        altura: "35 cm",
        edad: "5 años",
        precio: "$120.000",
        estado: "disponible",
      },
      {
        nombre: "Pino Negro #02",
        imagen: pinoNegro02,
        altura: "42 cm",
        edad: "6 años",
        precio: "$150.000",
        estado: "disponible",
      },
    ],
  },

  {
    titulo: "Ficus",
    imagen: ficus,
    descripcion: "Ideal para estilos verticales.",
    ejemplares: [
      {
        nombre: "Ficus #01",
        imagen: ficus01,
        altura: "30 cm",
        edad: "4 años",
        precio: "$100.000",
        estado: "disponible",
      },
      {
        nombre: "Ficus #02",
        imagen: ficus02,
        altura: "45 cm",
        edad: "6 años",
        precio: "$160.000",
        estado: "disponible",
      },
    ],
  },

  {
    titulo: "Pino Estrella",
    imagen: pinoEstrella,
    descripcion: "Evoca árboles de gran altura.",
    ejemplares: [
      {
        nombre: "Pino Estrella #01",
        imagen: pinoEstrella01,
        altura: "35 cm",
        edad: "5 años",
        precio: "$120.000",
        estado: "disponible",
      },
      {
        nombre: "Pino Estrella #02",
        imagen: pinoEstrella02,
        altura: "40 cm",
        edad: "6 años",
        precio: "$145.000",
        estado: "disponible",
      },
    ],
  },

  {
    titulo: "Guayabo Jaboticaba",
    imagen: guayaboJaboticaba,
    descripcion: "Capacidad de dar frutos.",
    ejemplares: [
      {
        nombre: "Jaboticaba #01",
        imagen: guayaboJaboticaba01,
        altura: "32 cm",
        edad: "5 años",
        precio: "$130.000",
        estado: "disponible",
      },
      {
        nombre: "Jaboticaba #02",
        imagen: guayaboJaboticaba02,
        altura: "35 cm",
        edad: "4 años",
        precio: "$150.000",
        estado: "disponible",
      },
    ],
  },

  {
    titulo: "Carbonero",
    imagen: carbonero,
    descripcion: "Hermoso árbol tropical.",
    ejemplares: [
      {
        nombre: "Carbonero #01",
        imagen: carbonero01,
        altura: "38 cm",
        edad: "5 años",
        precio: "$120.000",
        estado: "disponible",
      },
      {
        nombre: "Carbonero #02",
        imagen: carbonero02,
        altura: "32 cm",
        edad: "4 años",
        precio: "$110.000",
        estado: "disponible",
      },
    ],
  },
];

function Catalogo() {
  const [arbolSeleccionado, setArbolSeleccionado] = useState(null);

  return (
    <section id="catalogo">

      <h2>Nuestros árboles</h2>

      <div className="cards-container">
        {arboles.map((arbol) => (
          <Card
            key={arbol.titulo}
            titulo={arbol.titulo}
            imagen={arbol.imagen}
            descripcion={arbol.descripcion}
            onVerMas={() => {
              console.log("Árbol seleccionado:", arbol.titulo);
              setArbolSeleccionado(arbol);
            }}
          />
        ))}
      </div>

      {arbolSeleccionado && (
        <div className="catalogo-modal-fondo">

          <div className="catalogo-modal">

            <button
              className="catalogo-modal-cerrar"
              onClick={() => setArbolSeleccionado(null)}
            >
              ×
            </button>

            <h2>{arbolSeleccionado.titulo}</h2>

            <p>
              Ejemplares disponibles de esta especie:
            </p>

            <div className="ejemplares-container">

              {arbolSeleccionado.ejemplares.map((ejemplar) => (

                <div
                  className="ejemplar-card"
                  key={ejemplar.nombre}
                >

                  <img
                    src={ejemplar.imagen}
                    alt={ejemplar.nombre}
                  />

                  <h3>{ejemplar.nombre}</h3>

                  <p>
                    <strong>Altura:</strong> {ejemplar.altura}
                  </p>

                  <p>
                    <strong>Edad aproximada:</strong> {ejemplar.edad}
                  </p>

                  <p>
                    <strong>Precio:</strong> {ejemplar.precio}
                  </p>

                  <p
                    className={`estado ${ejemplar.estado.toLowerCase()}`}
                  >
                    <strong>Estado:</strong> {ejemplar.estado}
                  </p>

                  {ejemplar.estado === "disponible" && (
                    <button
                      className="ejemplar-consultar"
                      onClick={() => {
                      alert(
                      `Has seleccionado ${ejemplar.nombre} de ${arbolSeleccionado.titulo}`
                       );

                       const mensaje = encodeURIComponent(
                       `Hola, estoy interesado en el ${ejemplar.nombre} de ${arbolSeleccionado.titulo}. ¿Podrían brindarme más información?`
                       );

                       const numeroWhatsApp = "573013489951";

                       window.open(
                       `https://wa.me/${numeroWhatsApp}?text=${mensaje}`,
                       "_blank"
                       );
                       }}
                    > 
                      Consultar ejemplar
                    </button>
                  )}

                </div>

              ))}

            </div>

            <button
              className="catalogo-modal-boton"
              onClick={() => setArbolSeleccionado(null)}
            >
              Cerrar
            </button>

          </div>

        </div>
      )}

    </section>
  );
}

export default Catalogo;