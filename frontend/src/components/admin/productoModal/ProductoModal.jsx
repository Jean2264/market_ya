import { useState, Fragment } from "react";

import CaracteristicasSection from "./CaracteristicasSection";
import GeneralSection from "./GeneralSection";
import ImagenesSection from "./ImagenesSection";
import InventarioSection from "./InventarioSection";

import "./ProductoModal.css";

function ProductoModal({ onClose }) {
  const [pasoActual, setPasoActual] = useState("general");
  const [pasosHabilitados, setPasosHabilitados] = useState(["general"]);

  const [producto, setProducto] = useState({
    codigoProducto: "",
    nombre: "",
    modelo: "",
    descripcion: "",
    categoria: "",
    subcategoria: "",
    marca: "",
  });

  const actualizarProducto = (campo, valor) => {
    setProducto((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  const pasos = [
    { id: "general", titulo: "General" },
    { id: "caracteristicas", titulo: "Caracteristicas" },
    { id: "imagenes", titulo: "Imágenes" },
    { id: "inventario", titulo: "Inventario" },
  ];
  const cambiarPaso = (paso) => {
    setPasoActual(paso);
  };
  const estaHabilitado = (pasoId) => {
    return pasosHabilitados.includes(pasoId);
  };

  const renderizarSeccion = () => {
    switch (pasoActual) {
      case "general":
        return (
          <GeneralSection producto={producto} onChange={actualizarProducto} />
        );

      case "caracteristicas":
        return <CaracteristicasSection />;

      case "imagenes":
        return <ImagenesSection />;

      case "inventario":
        return <InventarioSection />;

      default:
        return null;
    }
  };

  return (
    <div className="producto-modal-overlay">
      <div
        className="producto-modal"
        role="dialog"
        aria-label="true"
        aria-labelledby="producto-modal-titulo"
      >
        {/**Encabezado */}
        <header className="producto-modal-header">
          <div className="header-titulo">
            <h2 id="producto-modal-titulo">
              <i className="bi bi-box-seam"></i>Nuevo Producto
            </h2>

            <p>Completa la información del producto</p>
          </div>
          <button className="close" type="button" onClick={onClose}>
            <i className="bi bi-x"></i>
          </button>
        </header>

        {/**pestanias*/}

        <nav className="producto-modal-steps">
          {pasos.map((paso, index) => {
            const activo = pasoActual === paso.id;
            const habilitado = estaHabilitado(paso.id);

            return (
              <Fragment key={paso.id}>
                {/* Tu botón */}
                <button
                  type="button"
                  disabled={!habilitado}
                  className={activo ? "step activo" : "step"}
                  onClick={() => cambiarPaso(paso.id)}
                >
                  <span>{index + 1}</span>
                  {paso.titulo}
                </button>

                {index < pasos.length - 1 && (
                  <i className="bi bi-chevron-right"></i>
                )}
              </Fragment>
            );
          })}
        </nav>

        <main className="producto-modal-content">{renderizarSeccion()}</main>

        <footer className="producto-modal-footer"></footer>
      </div>
    </div>
  );
}

export default ProductoModal;
