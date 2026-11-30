import promocion from '../assets/promocion.jpg';
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

function Promociones() {
  return (
    <div>
      <Helmet>
        <title>Promociones | TravelBol</title>
        <meta
          name="description"
          content="Explora las promociones de temporada de TravelBol para Uyuni, Cusco, Río de Janeiro y Cartagena."
        />
      </Helmet>

      <h1>Promociones de Temporada</h1>

      <img
        className="page-image page-image--promotions"
        src={promocion}
        width={1108}
        height={980}
        alt="Ilustración de destinos turísticos con un avión y una promoción de hasta 50 % de descuento."
      />

      <ul>

        <li>
          Uyuni 3 días y 2 noches
        </li>

        <li>
          Cusco y Machu Picchu
        </li>

        <li>
          Río de Janeiro
        </li>

        <li>
          Cartagena de Indias
        </li>

      </ul>

      <p>
        Promociones válidas hasta fin de mes.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </div>
  );
}

export default Promociones;