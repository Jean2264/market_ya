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
    { id: "caracteristicas", titulo: "Características" },
    { id: "imagenes", titulo: "Imágenes" },
    { id: "inventario", titulo: "Inventario" },
  ];

  const cambiarPaso = (paso) => {
    setPasoActual(paso);
  };

  const irAlPasoAnterior = () => {
    const indiceActual = pasos.findIndex((paso) => paso.id === pasoActual);

    if (indiceActual > 0) {
      setPasoActual(pasos[indiceActual - 1].id);
    }
  };

  const irAlSiguientePaso = () => {
    const indiceActual = pasos.findIndex((paso) => paso.id === pasoActual);

    if (indiceActual < pasos.length - 1) {
      const siguientePaso = pasos[indiceActual + 1].id;

      setPasosHabilitados((prev) =>
        prev.includes(siguientePaso) ? prev : [...prev, siguientePaso],
      );

      setPasoActual(siguientePaso);
    }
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
        aria-modal="true"
        aria-labelledby="producto-modal-titulo"
      >
        <header className="producto-modal-header">
          <div className="header-titulo">
            <h2 id="producto-modal-titulo">
              <i className="bi bi-box-seam"></i>
              Nuevo producto
            </h2>

            <p>Completá la información del producto</p>
          </div>

          <button
            className="close"
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
          >
            <i className="bi bi-x"></i>
          </button>
        </header>

        <nav className="producto-modal-steps">
          {pasos.map((paso, index) => {
            const activo = pasoActual === paso.id;
            const habilitado = estaHabilitado(paso.id);

            return (
              <Fragment key={paso.id}>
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
                  <i className="bi bi-chevron-right step-separator"></i>
                )}
              </Fragment>
            );
          })}
        </nav>

        <main className="producto-modal-content">{renderizarSeccion()}</main>

        <footer className="producto-modal-footer">
          {pasoActual !== "general" && (
            <button
              type="button"
              className="btn-anterior"
              onClick={irAlPasoAnterior}
            >
              <i className="bi bi-arrow-left"></i>
              Anterior
            </button>
          )}

          <div className="footer-spacer"></div>

          {pasoActual !== "inventario" && (
            <button
              type="button"
              className="btn-siguiente"
              onClick={irAlSiguientePaso}
            >
              Siguiente
              <i className="bi bi-arrow-right"></i>
            </button>
          )}

          {pasoActual === "inventario" && (
            <button type="button" className="btn-guardar">
              <i className="bi bi-check-lg"></i>
              Guardar producto
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}

export default ProductoModal;
