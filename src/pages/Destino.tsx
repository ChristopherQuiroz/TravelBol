import uyuni from '../assets/uyuni.jpg';
import { Link } from "react-router-dom";
import { Helmet } from 'react-helmet-async';

function Destino() {
  return (
    <div>
      <Helmet>
        <title>Salar de Uyuni | TravelBol</title>
        <meta
          name="description"
          content="Conoce el Salar de Uyuni, sus paisajes y el efecto espejo, y descubre un paquete turístico con transporte, hospedaje y guía."
        />
      </Helmet>

      <h1>Salar de Uyuni</h1>

      <img
        className="page-image page-image--destination"
        src={uyuni}
        width={360}
        height={140}
        alt="El Salar de Uyuni refleja las nubes en el agua durante la temporada de lluvias."
      />

      <p>
        El Salar de Uyuni es el desierto de sal más grande
        del mundo y uno de los principales atractivos
        turísticos de Bolivia.
      </p>

      <p>
        Durante la temporada de lluvias se produce
        un espectacular efecto espejo que atrae
        visitantes de todo el mundo.
      </p>

      <p>
        Incluye transporte, hospedaje y guía turístico.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </div>
  );
}

export default Destino;