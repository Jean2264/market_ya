import "./HomeSections.css";
import { useEffect, useState } from "react";
import { obtenerSeccionesHome } from "../../services/seccionService";
import HomeSection from "./HomeSection";

function HomeSections() {
  const [secciones, setSecciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarSecciones() {
      try {
        const data = await obtenerSeccionesHome();
        setSecciones(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    cargarSecciones();
  }, []);

  if (loading) return <p>Cargando secciones...</p>;
  if (error) return <p>{error}</p>;

  const tiposFijos = ["BENEFICIOS", "MARCAS"];

  const seccionesFijas = tiposFijos
    .map((tipo) => secciones.find((seccion) => seccion.tipo === tipo))
    .filter(Boolean);

  const seccionesProductos = secciones
    .filter((seccion) =>
      ["PRODUCTOS_NUEVOS", "PRODUCTOS_CATEGORIA"].includes(seccion.tipo),
    )
    .sort((a, b) => a.ordenhome - b.ordenhome);

  const seccionesParaMostrar = [...seccionesFijas, ...seccionesProductos];

  return (
    <div>
      {seccionesParaMostrar.map((seccion) => (
        <HomeSection key={seccion.idseccion} seccion={seccion} />
      ))}
    </div>
  );
}

export default HomeSections;
