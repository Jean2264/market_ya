import { useEffect, useState } from "react";

import { obtenerMarcasPaginadas } from "../../../services/marcaService";
import { obtenerCategoriasPaginadas } from "../../../services/categoriaService";
import { obtenerSubcategoriasPorCategoria } from "../../../services/subcategoriasService";
import Combobox from "../../common/Combobox";

import "./GeneralSection.css";

function GeneralSection({ mode = "create", producto, onChange }) {
  const [errors, setErrors] = useState({});
  const [comboboxAbierto, setComboboxAbierto] = useState(null);

  // MARCAS
  const [marcas, setMarcas] = useState([]);
  const [paginaMarcas, setPaginaMarcas] = useState(1);
  const [busquedaMarcas, setBusquedaMarcas] = useState("");
  const [paginacionMarcas, setPaginacionMarcas] = useState(null);
  const [cargandoMarcas, setCargandoMarcas] = useState(false);

  // CATEGORÍAS
  // Pendiente conectar con sus servicios.
  const [categorias, setCategorias] = useState([]);
  const [paginaCategorias, setPaginaCategorias] = useState(1);
  const [busquedaCategorias, setBusquedaCategorias] = useState("");
  const [paginacionCategorias, setPaginacionCategorias] = useState(null);
  const [cargandoCategorias, setCargandoCategorias] = useState(false);
  // SUBCATEGORÍAS
  const [subcategorias, setSubcategorias] = useState([]);
  const [paginaSubcategorias, setPaginaSubcategorias] = useState(1);
  const [busquedaSubcategorias, setBusquedaSubcategorias] = useState("");
  const [paginacionSubcategorias, setPaginacionSubcategorias] = useState(null);
  const [cargandoSubcategorias, setCargandoSubcategorias] = useState(false);

  const esVisualizacion = mode === "view";

  // CARGA DE MARCAS
  useEffect(() => {
    let cancelado = false;

    const cargarMarcas = async () => {
      setCargandoMarcas(true);

      try {
        const respuesta = await obtenerMarcasPaginadas(
          paginaMarcas,
          10,
          busquedaMarcas,
        );

        if (cancelado) return;

        if (paginaMarcas === 1) {
          setMarcas(respuesta.data);
        } else {
          setMarcas((prev) => [...prev, ...respuesta.data]);
        }

        setPaginacionMarcas(respuesta.pagination);
      } catch (error) {
        if (!cancelado) {
          console.error("Error al cargar las marcas:", error);
        }
      } finally {
        if (!cancelado) {
          setCargandoMarcas(false);
        }
      }
    };

    cargarMarcas();

    return () => {
      cancelado = true;
    };
  }, [paginaMarcas, busquedaMarcas]);

  //CARGA CATEGORIAS
  useEffect(() => {
    let cancelado = false;

    const cargarCategorias = async () => {
      setCargandoCategorias(true);

      try {
        const resultado = await obtenerCategoriasPaginadas(
          paginaCategorias,
          10,
          busquedaCategorias,
        );

        if (cancelado) return;

        if (paginaCategorias === 1) {
          setCategorias(resultado.data);
        } else {
          setCategorias((prev) => [...prev, ...resultado.data]);
        }

        setPaginacionCategorias(resultado.pagination);
      } catch (error) {
        if (!cancelado) {
          console.error("Error al cargar categorias:", error);
        }
      } finally {
        if (!cancelado) {
          setCargandoCategorias(false);
        }
      }
    };

    cargarCategorias();

    return () => {
      cancelado = true;
    };
  }, [paginaCategorias, busquedaCategorias]);

  //CARGAR SUBCATEGORIAS
  useEffect(() => {
    if (!producto.categoria) {
      setSubcategorias([]);
      setPaginacionSubcategorias(null);
      return;
    }

    let cancelado = false;

    const cargarSubcategorias = async () => {
      setCargandoSubcategorias(true);

      try {
        const resultado = await obtenerSubcategoriasPorCategoria(
          producto.categoria,
          paginaSubcategorias,
          10,
          busquedaSubcategorias,
        );

        if (cancelado) return;

        if (paginaSubcategorias === 1) {
          setSubcategorias(resultado.data);
        } else {
          setSubcategorias((prev) => [...prev, ...resultado.data]);
        }

        setPaginacionSubcategorias(resultado.pagination);
      } catch (error) {
        if (!cancelado) {
          console.error("Error al cargar subcategorías:", error);
        }
      } finally {
        if (!cancelado) {
          setCargandoSubcategorias(false);
        }
      }
    };

    cargarSubcategorias();

    return () => {
      cancelado = true;
    };
  }, [producto.categoria, paginaSubcategorias, busquedaSubcategorias]);

  // BÚSQUEDA DE MARCAS
  const buscarMarcas = (texto) => {
    setBusquedaMarcas(texto);
    setPaginaMarcas(1);
  };

  //BUSQUEDA DE CATEGORIAS
  const buscarCategorias = (texto) => {
    setBusquedaCategorias(texto);
    setPaginaCategorias(1);
  };

  //BUSQUEDA SUBCATEGORIAS
  const buscarSubcategorias = (texto) => {
    setBusquedaSubcategorias(texto);
    setPaginaSubcategorias(1);
  };

  // PAGINACIÓN DE MARCAS
  const cargarMasMarcas = () => {
    if (
      !cargandoMarcas &&
      paginacionMarcas &&
      paginaMarcas < paginacionMarcas.totalPages
    ) {
      setPaginaMarcas((prev) => prev + 1);
    }
  };

  //PAGINACION DE CATEGORIAS
  const cargarMasCategorias = () => {
    if (
      !cargandoCategorias &&
      paginacionCategorias &&
      paginaCategorias < paginacionCategorias.totalPages
    ) {
      setPaginaCategorias((prev) => prev + 1);
    }
  };

  const cargarMasSubcategorias = () => {
    if (
      !cargandoSubcategorias &&
      paginacionSubcategorias &&
      paginaSubcategorias < paginacionSubcategorias.totalPages
    ) {
      setPaginaSubcategorias((prev) => prev + 1);
    }
  };

  const hayMasMarcas = paginaMarcas < (paginacionMarcas?.totalPages ?? 0);

  const hayMasCategorias =
    paginaCategorias < (paginacionCategorias?.totalPages ?? 0);

  const hayMasSubcategorias =
    paginaSubcategorias < (paginacionSubcategorias?.totalPages ?? 0);

  // CATEGORÍA
  const seleccionarCategoria = (valor) => {
    onChange("categoria", valor);
    onChange("subcategoria", "");

    setPaginaSubcategorias(1);
    setBusquedaSubcategorias("");
    setSubcategorias([]);
    setPaginacionSubcategorias(null);
  };
  const claseInput = (name) =>
    `producto-input ${errors[name] ? "is-invalid" : ""}`;

  return (
    <section className="general-section">
      <div className="general-section-header">
        <h2>Información general</h2>
        <p>Ingresá los datos principales del producto.</p>
      </div>

      <div className="general-section-content">
        {/* CÓDIGO DEL PRODUCTO */}
        <label className="producto-label">
          <span>Código del producto</span>

          <input
            className={claseInput("codigoProducto")}
            name="codigoProducto"
            type="text"
            value={producto.codigoProducto}
            placeholder="Se genera automáticamente"
            readOnly
          />
        </label>

        {/* NOMBRE */}
        <label className="producto-label">
          <span>Nombre del producto</span>

          <input
            className={claseInput("nombre")}
            name="nombre"
            type="text"
            autoComplete="off"
            placeholder="Ingresá el nombre del producto"
            value={producto.nombre}
            disabled={esVisualizacion}
            onChange={(e) => onChange("nombre", e.target.value)}
          />
        </label>

        {/* MARCA */}
        <label className="producto-label">
          <span>Marca</span>

          <Combobox
            options={marcas}
            getOptionValue={(marca) => marca.idmarca}
            getOptionLabel={(marca) => marca.nombre}
            value={producto.marca}
            onChange={(valor) => onChange("marca", valor)}
            onSearch={buscarMarcas}
            onLoadMore={cargarMasMarcas}
            loading={cargandoMarcas}
            hasMore={hayMasMarcas}
            disabled={esVisualizacion}
            isOpen={comboboxAbierto === "marca"}
            onOpenChange={(abierto) =>
              setComboboxAbierto(abierto ? "marca" : null)
            }
          />
        </label>

        {/* MODELO */}
        <label className="producto-label">
          <span>Modelo</span>

          <input
            className={claseInput("modelo")}
            name="modelo"
            type="text"
            autoComplete="off"
            placeholder="Ingresá el modelo del producto"
            value={producto.modelo}
            disabled={esVisualizacion}
            onChange={(e) => onChange("modelo", e.target.value)}
          />
        </label>

        {/* CATEGORÍA */}
        <label className="producto-label">
          <span>Categoría</span>

          <Combobox
            options={categorias}
            getOptionValue={(categoria) => categoria.idcategoria}
            getOptionLabel={(categoria) => categoria.nombre}
            value={producto.categoria}
            onChange={seleccionarCategoria}
            onSearch={buscarCategorias}
            onLoadMore={cargarMasCategorias}
            loading={cargandoCategorias}
            hasMore={hayMasCategorias}
            placeholder="Seleccionar categoría..."
            disabled={esVisualizacion}
            isOpen={comboboxAbierto === "categoria"}
            onOpenChange={(abierto) =>
              setComboboxAbierto(abierto ? "categoria" : null)
            }
          />
        </label>

        {/* SUBCATEGORÍA */}
        <label className="producto-label">
          <span>Subcategoría</span>

          <Combobox
            options={subcategorias}
            getOptionValue={(subcategoria) => subcategoria.idsubcategoria}
            getOptionLabel={(subcategoria) => subcategoria.nombre}
            value={producto.subcategoria}
            onChange={(valor) => onChange("subcategoria", valor)}
            onSearch={buscarSubcategorias}
            onLoadMore={cargarMasSubcategorias}
            loading={cargandoSubcategorias}
            hasMore={hayMasSubcategorias}
            placeholder={
              producto.categoria
                ? "Seleccionar subcategoría..."
                : "Primero seleccioná una categoría"
            }
            disabled={!producto.categoria || esVisualizacion}
            isOpen={comboboxAbierto === "subcategoria"}
            onOpenChange={(abierto) =>
              setComboboxAbierto(abierto ? "subcategoria" : null)
            }
          />
        </label>

        {/* DESCRIPCIÓN */}
        <label className="producto-label">
          <span>Descripción</span>

          <textarea
            className="producto-textarea"
            name="descripcion"
            placeholder="Agregá una descripción del producto..."
            rows={4}
            value={producto.descripcion}
            disabled={esVisualizacion}
            onChange={(e) => onChange("descripcion", e.target.value)}
          />
        </label>
      </div>
    </section>
  );
}

export default GeneralSection;
