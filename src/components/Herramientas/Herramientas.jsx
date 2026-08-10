import { useState } from "react";
import "./Herramientas.css";
import Card from "../Card/Card";

import tijeras from "../../assets/images/Herramientas/tijeras.jpg";
import alicates from "../../assets/images/Herramientas/alicates.jpg";
import alambre from "../../assets/images/Herramientas/alambre.jpg";
import sustrato from "../../assets/images/Herramientas/sustrato.jpg";
import musgo from "../../assets/images/Herramientas/musgo.jpg";
import macetas from "../../assets/images/Herramientas/macetas.png";

const herramientas = [
  {
    nombre: "Tijeras de poda",
    imagen: tijeras,
    descripcion:
      "Para realizar cortes precisos y controlar el crecimiento de las ramas.",
    detalle:
      "Las tijeras de poda permiten realizar cortes limpios y precisos en ramas y brotes. Son una herramienta fundamental para mantener la forma y el desarrollo adecuado del bonsái.",
    paraQueSirve:
      "Se utilizan para cortar ramas, brotes y pequeñas partes del árbol que necesitan ser retiradas o controladas.",
    recomendaciones: [
      "Mantener las hojas limpias y afiladas.",
      "Desinfectar la herramienta antes y después de utilizarla.",
      "Realizar cortes limpios para reducir daños en la planta.",
    ],
  },

  {
    nombre: "Alicates",
    imagen: alicates,
    descripcion:
      "Útiles para trabajar ramas, alambres y realizar diferentes tareas de formación.",
    detalle:
      "Los alicates son utilizados principalmente durante los trabajos de formación y alambrado. Permiten manipular ramas y cortar alambres con mayor precisión.",
    paraQueSirve:
      "Son útiles para manipular alambres, trabajar ramas y realizar tareas de formación que requieren mayor precisión.",
    recomendaciones: [
      "Utilizar el alicate adecuado para cada tarea.",
      "Evitar ejercer una presión excesiva sobre las ramas.",
      "Mantener la herramienta limpia y en buen estado.",
    ],
  },

  {
    nombre: "Alambre",
    imagen: alambre,
    descripcion:
      "Utilizado para orientar y dar forma a las ramas durante el proceso de formación.",
    detalle:
      "El alambre permite orientar las ramas progresivamente hasta conseguir la estructura deseada. Su utilización requiere cuidado para evitar marcas o daños en la corteza.",
    paraQueSirve:
      "Se utiliza para posicionar y orientar las ramas del bonsái durante su proceso de formación.",
    recomendaciones: [
      "Elegir un calibre adecuado para la rama.",
      "No apretar demasiado el alambre.",
      "Revisar periódicamente que no esté marcando la corteza.",
    ],
  },

  {
    nombre: "Sustrato",
    imagen: sustrato,
    descripcion:
      "Mezcla adecuada para proporcionar soporte, drenaje y condiciones favorables para las raíces.",
    detalle:
      "Un buen sustrato debe proporcionar drenaje, aireación y retención adecuada de humedad. La elección dependerá de las necesidades de cada especie y de las condiciones de cultivo.",
    paraQueSirve:
      "Proporciona soporte a las raíces y ayuda a mantener un equilibrio adecuado entre humedad, drenaje y aireación.",
    recomendaciones: [
      "Utilizar materiales con buen drenaje.",
      "Elegir la mezcla según las necesidades de la especie.",
      "Evitar que el sustrato permanezca constantemente saturado de agua.",
    ],
  },

  {
    nombre: "Musgo",
    imagen: musgo,
    descripcion:
      "Material decorativo que también ayuda a conservar humedad en determinadas condiciones.",
    detalle:
      "El musgo puede utilizarse para mejorar la presentación del bonsái y ayudar a conservar humedad en la superficie del sustrato. También aporta un aspecto natural a la composición.",
    paraQueSirve:
      "Puede utilizarse como elemento decorativo y para ayudar a conservar humedad en la superficie del sustrato.",
    recomendaciones: [
      "Evitar mantenerlo constantemente saturado de agua.",
      "Colocarlo de manera que no impida la correcta ventilación del sustrato.",
      "Mantenerlo limpio y controlar su crecimiento.",
    ],
  },

  {
    nombre: "Macetas",
    imagen: macetas,
    descripcion:
      "Recipientes especialmente seleccionados para el cultivo y presentación de bonsáis.",
    detalle:
      "La elección de una maceta debe considerar el tamaño, estilo y características del bonsái. Además de cumplir una función estética, debe permitir un buen drenaje.",
    paraQueSirve:
      "Proporcionan el espacio necesario para el desarrollo de las raíces y forman parte importante de la presentación estética del bonsái.",
    recomendaciones: [
      "Elegir un tamaño adecuado para el árbol.",
      "Comprobar que tenga buenos orificios de drenaje.",
      "Considerar la forma y el estilo del bonsái al elegirla.",
    ],
  },
];

function Herramientas() {
  const [herramientaSeleccionada, setHerramientaSeleccionada] = useState(null);

  return (
    <section id="herramientas" className="herramientas">
      <h2>Herramientas y materiales</h2>

      <p className="herramientas-intro">
        Todo lo necesario para el mantenimiento, cuidado y formación de tus
        bonsáis.
      </p>

      <div className="herramientas-container">
        {herramientas.map((herramienta) => (
          <Card
            key={herramienta.nombre}
            titulo={herramienta.nombre}
            imagen={herramienta.imagen}
            descripcion={herramienta.descripcion}
            onVerMas={() => setHerramientaSeleccionada(herramienta)}
          />
        ))}
      </div>

      {herramientaSeleccionada && (
        <div className="modal-fondo">
          <div className="modal-contenido">

            <button
              className="modal-cerrar"
              onClick={() => setHerramientaSeleccionada(null)}
            >
              ×
            </button>

            <img
              src={herramientaSeleccionada.imagen}
              alt={herramientaSeleccionada.nombre}
            />

            <h2>{herramientaSeleccionada.nombre}</h2>

            <p>{herramientaSeleccionada.detalle}</p>

            <h3>¿Para qué sirve?</h3>

            <p>{herramientaSeleccionada.paraQueSirve}</p>

            <h3>Recomendaciones</h3>

            <ul>
              {herramientaSeleccionada.recomendaciones.map(
                (recomendacion, index) => (
                  <li key={index}>{recomendacion}</li>
                )
              )}
            </ul>

            <button
              onClick={() => {

                  alert(
                 `Has seleccionado ${herramientaSeleccionada.nombre}`
                 );

                 const mensaje = encodeURIComponent(
                  `Hola, estoy interesado en ${herramientaSeleccionada.nombre}. ¿Podrían brindarme más información?`
                );

                   const numeroWhatsApp = "573013489951";

                  window.open(
                  `https://wa.me/${numeroWhatsApp}?text=${mensaje}`,
                  "_blank"
                 );

                 }}
                 >
                 Consultar herramienta
            </button>


              <button
                        className="modal-boton"
                        onClick={() => setHerramientaSeleccionada(null)}
              >
                        Cerrar
             </button>

          </div>
        </div>
      )}
    </section>
  );
}

export default Herramientas;