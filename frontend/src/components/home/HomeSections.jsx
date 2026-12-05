import "./HomeSections.css";
import { useEffect, useState } from "react";
import HomeSection from "./HomeSection";
import * as seccionesService from "../../services/seccionService.js";

const TIPOS_FIJOS = ["CARRUSEL_PRINCIPAL", "BENEFICIOS", "MARCAS"];
function HomeSections() {
  const [secciones, setSecciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarSecciones() {
      try {
        const data = await seccionesService.obtenerSeccionesHome();
        setSecciones(data);
      } catch (error) {
        setError("Error al cargar las secciones");
      } finally {
        setLoading(false);
      }
    }

    cargarSecciones();
  }, []);

  if (loading) {
    return <p>Cargando secciones...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  //secciones que siempre aparecen en el home
  const seccionesFijas = TIPOS_FIJOS.map((tipo) =>
    secciones.find((seccion) => seccion.tipo === tipo),
  ).filter(Boolean); //filtra los undefined

  //secciones de productos: el admin define el orden
  const seccionesProductos = secciones
    .filter((seccion) => seccion.tipo === "PRODUCTOS")
    .sort((a, b) => a.orden - b.orden);

  const seccionesParaMostrar = [...seccionesFijas, ...seccionesProductos];

  return (
    <div className="home-sections">
      {seccionesParaMostrar.map((seccion) => (
        <HomeSection key={seccion.id} seccion={seccion} />
      ))}
    </div>
  );
}

export default HomeSections;
