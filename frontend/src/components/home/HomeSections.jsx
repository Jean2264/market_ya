import "./HomeSections.css";
import { useEffect, useState } from "react";
import { obtenerSeccionesHome } from "../../services/seccionService";
import * as beneficioService from "../../services/beneficioService";
import * as marcasService from "../../services/marcaService";
import HomeSection from "./HomeSection";

function HomeSections() {
  const [secciones, setSecciones] = useState([]);
  const [beneficios, setBeneficios] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarDatosHome() {
      try {
        const [dataSecciones, dataBeneficios, dataMarcas] = await Promise.all([
          obtenerSeccionesHome(),
          beneficioService.obtenerBeneficiosHome(),
          marcasService.obtenerMarcasHome(),
        ]);
        setSecciones(dataSecciones);
        setBeneficios(dataBeneficios);
        setMarcas(dataMarcas);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    cargarDatosHome();
  }, []);

  if (loading) return <p>Cargando secciones...</p>;
  if (error) return <p>{error}</p>;

  const tiposFijos = ["CARRUSEL_PRINCIPAL", "BENEFICIOS", "MARCAS"];

  const seccionesFijas = tiposFijos
    .map((tipo) => secciones.find((seccion) => seccion.tipo === tipo))
    .filter(Boolean);

  const seccionesProductos = secciones
    .filter((seccion) => seccion.tipo === "PRODUCTOS")
    .sort((a, b) => a.ordenhome - b.ordenhome);

  const seccionesParaMostrar = [...seccionesFijas, ...seccionesProductos];

  return (
    <div>
      {seccionesParaMostrar.map((seccion) => (
        <HomeSection
          key={seccion.idseccion}
          seccion={seccion}
          beneficios={beneficios}
          marcas={marcas}
        />
      ))}
    </div>
  );
}

export default HomeSections;
