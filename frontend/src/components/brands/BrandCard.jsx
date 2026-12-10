import { Link } from "react-router-dom";
import "./BrandCard.css";

function BrandCard({ marca }) {
  return (
    <Link to={`/marcas/${marca.idmarca}`} className="brand-card">
      <div className="brand-card-image">
        <img
          src={`http://localhost:3000${marca.imagen}`}
          alt={`Logo de ${marca.nombre}`}
        />
      </div>

      <h3>{marca.nombre}</h3>
    </Link>
  );
}

export default BrandCard;
