import { useState } from "react";

function GeneralSection({ mode = "create" }) {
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
            />
          </span>
        </label>
      </div>
    </section>
  );
}

export default GeneralSection;
