import { useState } from "react";
import "./CaracteristicasSection.css";

const caracteristicasPrueba = [
  { id: 1, nombre: "Procesador" },
  { id: 2, nombre: "Memoria RAM" },
  { id: 3, nombre: "Almacenamiento" },
  { id: 4, nombre: "Color" },
  { id: 5, nombre: "Modelo" },
  { id: 6, nombre: "Pantalla" },
  { id: 7, nombre: "Resolución" },
  { id: 8, nombre: "Peso" },
  { id: 9, nombre: "Conectividad" },
  { id: 10, nombre: "Material" },
  { id: 11, nombre: "Batería" },
  { id: 12, nombre: "Sistema operativo" },
];

function CaracteristicasSection() {
  const [caracteristicas, setCaracteristicas] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const caracteristicasFiltradas = caracteristicasPrueba.filter(
    (caracteristica) =>
      caracteristica.nombre.toLowerCase().includes(busqueda.toLowerCase()),
  );

  const agregarCaracteristica = (caracteristica) => {
    const yaExiste = caracteristicas.some(
      (item) => item.id === caracteristica.id,
    );

    if (yaExiste) return;

    setCaracteristicas((prev) => [...prev, { ...caracteristica, valor: "" }]);
  };

  const eliminarCaracteristica = (id) => {
    setCaracteristicas((prev) => prev.filter((item) => item.id !== id));
  };

  const actualizarValor = (id, valor) => {
    setCaracteristicas((prev) =>
      prev.map((item) => (item.id === id ? { ...item, valor } : item)),
    );
  };

  return (
    <section className="caracteristicas-section">
      {/* ENCABEZADO */}
      <header className="caracteristicas-header">
        <div className="caracteristicas-header-info">
          <h3>Características</h3>
          <p>Seleccioná los atributos del producto.</p>
        </div>

        <button type="button" className="btn-agregar-caracteristica">
          <i className="bi bi-plus-lg"></i>
          Agregar característica
        </button>
      </header>

      {/* BUSCADOR */}
      <div className="caracteristicas-buscador">
        <i className="bi bi-search"></i>

        <input
          type="text"
          placeholder="Buscar característica..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        {busqueda && (
          <button
            type="button"
            onClick={() => setBusqueda("")}
            className="btn-limpiar-busqueda"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        )}
      </div>

      {/* CARACTERÍSTICAS DISPONIBLES */}
      <div className="caracteristicas-disponibles">
        {caracteristicasFiltradas.map((caracteristica) => {
          const seleccionada = caracteristicas.some(
            (item) => item.id === caracteristica.id,
          );

          return (
            <button
              type="button"
              key={caracteristica.id}
              className={`caracteristica-chip ${
                seleccionada ? "seleccionada" : ""
              }`}
              onClick={() => agregarCaracteristica(caracteristica)}
              disabled={seleccionada}
            >
              <span>{caracteristica.nombre}</span>
              <i className="bi bi-plus-lg"></i>
            </button>
          );
        })}

        {caracteristicasFiltradas.length === 0 && (
          <p className="caracteristicas-sin-resultados">
            No se encontraron características.
          </p>
        )}
      </div>

      {/* CARACTERÍSTICAS SELECCIONADAS */}
      {caracteristicas.length > 0 && (
        <div className="caracteristicas-seleccionadas">
          <div className="caracteristicas-seleccionadas-header">
            <h4>Características del producto</h4>
            <span>{caracteristicas.length} seleccionadas</span>
          </div>

          <div className="caracteristicas-lista">
            {caracteristicas.map((caracteristica) => (
              <div className="caracteristica-item" key={caracteristica.id}>
                <div className="caracteristica-nombre">
                  {caracteristica.nombre}
                </div>

                <div className="caracteristica-valor">
                  <input
                    type="text"
                    placeholder="Ingresar valor..."
                    value={caracteristica.valor}
                    onChange={(e) =>
                      actualizarValor(caracteristica.id, e.target.value)
                    }
                  />
                </div>

                <button
                  type="button"
                  className="btn-eliminar-caracteristica"
                  onClick={() => eliminarCaracteristica(caracteristica.id)}
                  title="Eliminar característica"
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default CaracteristicasSection;
