import { useState, useEffect, Fragment } from "react";
import { obtenerMarcasPaginadas } from "../../../services/marcaService";
import Combobox from "../../common/Combobox";

function GeneralSection({ mode = "create", producto, onChange }) {
  const [errors, setErrors] = useState({});

  const [marcas, setMarcas] = useState([]);
  const [paginaMarcas, setPaginaMarcas] = useState(1);
  const [busquedaMarcas, setBusquedaMarcas] = useState("");
  const [paginacionMarcas, setPaginacionMarcas] = useState(null);
  const [cargandoMarcas, setCargandoMarcas] = useState(false);

  const esCreacion = mode === "create";
  const esVisualizacion = mode === "view";
  const esEdicion = mode === "edit";

  const cargarMarcas = async () => {
    setCargandoMarcas(true);
    try {
      const respuesta = await obtenerMarcasPaginadas(
        paginaMarcas,
        10,
        busquedaMarcas,
      );

      setMarcas(respuesta.data);
      setPaginacionMarcas(respuesta.pagination);
    } catch (error) {
      console.error("Error al cargar las marcas", error);
    } finally {
      setCargandoMarcas(false);
    }
  };

  useEffect(() => {
    cargarMarcas();
  }, [paginaMarcas, busquedaMarcas]);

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
        <label className="producto-label">
          <span>
            Marca
            <Combobox
              options={marcas}
              getOptionLabel={(marca) => marca.nombre}
              getOptionValue={(marca) => marca.idmarca}
              loading={cargandoMarcas}
              value={producto.marca}
              onChange={(valor) => onChange("marca", valor)}
              onSearch={(texto) => {
                setBusquedaMarcas(texto);
                setPaginaMarcas(1);
              }}
            />
          </span>
        </label>
      </div>
    </section>
  );
}

export default GeneralSection;
