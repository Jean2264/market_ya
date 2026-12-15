import "./Inventario.css";
import { useState } from "react";
import SearchBar from "../../components/common/SearchBar";

function Iventario() {
  const [busqueda, setBusqueda] = useState("");

  return (
    <div className="inventary-page">
      {/**encabezado */}
      <div className="inventary-header">
        <div className="inventary-toolbar">
          <SearchBar
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar productos"
          />

          <div className="iventary-actions">
            <button className="btn-add-product">
              <i className="bi bi-plus-lg"></i>
              Agregar producto
            </button>

            <button className="btn-more-options" aria-label="Más opciones">
              <i className="bi bi-three-dots-vertical"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Iventario;
