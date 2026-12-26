import { useState } from "react";

function GeneralSection({ mode = "create", producto, onChange }) {
  const [errors, setErrors] = useState({});

  const esCreacion = mode === "create";
  const esVisualizacion = mode === "view";
  const esEdicion = mode === "edit";

  const claseInput = (name) =>
    `producto-input ${errors[name] ? "is-invalid" : ""}`;

  return (
    <section className="general-section">
      <h2>Información general</h2>
      <div className="general-section-content">
        <label className="producto-label">
          <span>
            Codigo producto{" "}
            {/**{!esVisualizacion && (
              <span className="span-required">Opcional</span>
            )} */}
            <input
              className={claseInput("codigoProducto")}
              name="codigoProducto"
              type="text"
              autoComplete="off"
              placeholder="se autocompleta"
              value={producto.codigoProducto}
              onChange={(e) => onChange("codigoProducto", e.target.value)}
            />
          </span>
        </label>
        <label className="producto-label">
          <span>
            Nombre{" "}
            <input
              className={claseInput("nombre")}
              name="nombre"
              type="text"
              autoComplete="off"
              placeholder="se autocompleta"
              value={producto.nombre}
              onChange={(e) => onChange("nombre", e.target.value)}
            />
          </span>
        </label>
      </div>
    </section>
  );
}

export default GeneralSection;
