import { Link } from "react-router-dom";
import travel from '../assets/travel.jpg';
import { Helmet } from 'react-helmet-async';

function Home() {
  return (
    <div>
      <Helmet>
        <title>Inicio | TravelBol</title>
        <meta
          name="description"
          content="Descubre destinos turísticos nacionales e internacionales, paquetes, hospedaje y asesoramiento para tus vacaciones con TravelBol."
        />
      </Helmet>

      <h1>TravelBol</h1>

      <img
        className="page-image page-image--home"
        src={travel}
        width={845}
        height={549}
        alt="Señal de madera con el texto «Time to Travel» en una playa."
      />

      <p>
        Descubre destinos turísticos nacionales e internacionales.
      </p>

      <p>
        Nuestra agencia ofrece paquetes turísticos,
        hospedaje y asesoramiento para tus vacaciones.
      </p>

      <nav aria-label="Navegación principal">
        <Link to="/destino">
          Ver destino destacado
        </Link>
        <Link to="/promociones">
          Ver promociones
        </Link>
      </nav>

    </div>
  );
}

export default Home;