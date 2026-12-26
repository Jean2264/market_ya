import "./Inventario.css";
import { useState, useEffect, useRef } from "react";

import SearchBar from "../../components/common/SearchBar";
import DataTable from "../../components/admin/DataTable";
import Pagination from "../../components/admin/Pagination";
import ProductoModal from "../../components/admin/productoModal/ProductoModal";
// Productos de prueba
const productosIniciales = [
  {
    id: 1,
    nombre: "JBL Wave Beam 2 TWS",
    categoria: "Auriculares",
    marca: "JBL",
    precio: 94939,
    stock: 12,
  },
  {
    id: 2,
    nombre: "JBL Boombox 3",
    categoria: "Parlantes",
    marca: "JBL",
    precio: 785699,
    stock: 5,
  },
  {
    id: 3,
    nombre: "Samsung Monitor S3",
    categoria: "Monitores",
    marca: "Samsung",
    precio: 170999,
    stock: 8,
  },
  {
    id: 4,
    nombre: "Philips Freidora de aire",
    categoria: "Cocina",
    marca: "Philips",
    precio: 217509,
    stock: 6,
  },
  {
    id: 5,
    nombre: "Novohome Freidora 8.5L",
    categoria: "Cocina",
    marca: "Novohome",
    precio: 99999,
    stock: 10,
  },
  {
    id: 6,
    nombre: "Samsung Smart TV 50",
    categoria: "Televisores",
    marca: "Samsung",
    precio: 650000,
    stock: 4,
  },
  {
    id: 7,
    nombre: "JBL Tune 520BT",
    categoria: "Auriculares",
    marca: "JBL",
    precio: 69999,
    stock: 15,
  },
  {
    id: 8,
    nombre: "Philips Parlante Bluetooth",
    categoria: "Parlantes",
    marca: "Philips",
    precio: 85000,
    stock: 3,
  },
  {
    id: 9,
    nombre: "Samsung Odyssey G5",
    categoria: "Monitores",
    marca: "Samsung",
    precio: 420000,
    stock: 7,
  },
  {
    id: 10,
    nombre: "Novohome Cafetera",
    categoria: "Cocina",
    marca: "Novohome",
    precio: 120000,
    stock: 9,
  },
];

function Inventario() {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [productos] = useState(productosIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);

  const [productosPorPagina, setProductosPorPagina] = useState(10);

  const tablaRef = useRef(null);

  const abrirModal = () => {
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
  };

  // Buscar productos
  const productosFiltrados = productos.filter((producto) => {
    const termino = busqueda.toLowerCase();

    return (
      producto.nombre.toLowerCase().includes(termino) ||
      producto.categoria.toLowerCase().includes(termino) ||
      producto.marca.toLowerCase().includes(termino)
    );
  });

  // Paginación
  const totalPaginas = Math.max(
    1,
    Math.ceil(productosFiltrados.length / productosPorPagina),
  );

  const indiceInicial = (paginaActual - 1) * productosPorPagina;

  const productosPaginados = productosFiltrados.slice(
    indiceInicial,
    indiceInicial + productosPorPagina,
  );

  useEffect(() => {
    const calcularFilasVisibles = () => {
      if (!tablaRef.current) return;

      const tabla = tablaRef.current;
      const posicion = tabla.getBoundingClientRect();

      //espacio reservado para la paginacion y sus imagenes

      const espacionFooter = 90;

      //altura aproximada del encabezado de la tabla

      const alturaEncabezado = 48;

      //altura apriximada de cada fila

      const alturaFila = 58;
      const espacioDisponible =
        window.innerHeight - posicion.top - espacionFooter;

      const filasDisponibles = Math.floor(
        (espacioDisponible - alturaEncabezado) / alturaFila,
      );

      //minimo 1 y maximo 20 productos

      const cantidad = Math.max(1, Math.min(20, filasDisponibles));

      setProductosPorPagina(cantidad);
      setPaginaActual(1);
    };

    calcularFilasVisibles();

    window.addEventListener("resize", calcularFilasVisibles);

    return () => {
      window.removeEventListener("resize", calcularFilasVisibles);
    };
  }, []);

  // Formato de precio
  const formatearPrecio = (precio) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(precio);

  // Columnas
  const columnas = [
    {
      accessor: "nombre",
      header: "Producto",
    },
    {
      accessor: "categoria",
      header: "Categoría",
    },
    {
      accessor: "marca",
      header: "Marca",
    },
    {
      accessor: "precio",
      header: "Precio",
      render: (producto) => (
        <span className="inventory-price">
          {formatearPrecio(producto.precio)}
        </span>
      ),
    },
    {
      accessor: "stock",
      header: "Stock",
      render: (producto) => (
        <span
          className={`inventory-stock ${
            producto.stock <= 5 ? "low-stock" : ""
          }`}
        >
          {producto.stock} unidades
        </span>
      ),
    },
    {
      accessor: "acciones",
      header: "Acciones",
      render: (producto) => (
        <div className="inventory-actions-cell">
          <button
            type="button"
            className="action-button action-view"
            title="Ver producto"
            onClick={() => console.log("Ver:", producto)}
          >
            <i className="bi bi-eye"></i>
          </button>

          <button
            type="button"
            className="action-button action-edit"
            title="Editar producto"
            onClick={() => console.log("Editar:", producto)}
          >
            <i className="bi bi-pencil-square"></i>
          </button>

          <button
            type="button"
            className="action-button action-delete"
            title="Eliminar producto"
            onClick={() => console.log("Eliminar:", producto)}
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      ),
    },
  ];

  function handleBusqueda(e) {
    setBusqueda(e.target.value);
    setPaginaActual(1);
  }

  return (
    <div className="inventory-page">
      {/* Encabezado */}
      <div className="inventory-header">
        <div>
          <h1>Inventario</h1>
        </div>
      </div>

      {/* Barra de herramientas */}
      <div className="inventory-toolbar">
        <SearchBar
          value={busqueda}
          onChange={handleBusqueda}
          placeholder="Buscar productos..."
        />

        <div className="inventory-actions">
          <button
            className="btn-add-product"
            type="button"
            onClick={abrirModal}
          >
            <i className="bi bi-plus-lg"></i>
            Agregar producto
          </button>

          <button
            className="btn-more-options"
            type="button"
            aria-label="Más opciones"
          >
            <i className="bi bi-three-dots-vertical"></i>
          </button>
        </div>
      </div>

      {/* Tabla */}
      <div className="inventory-table" ref={tablaRef}>
        <DataTable columns={columnas} data={productosPaginados} rowKey="id" />
      </div>

      {/* Paginación */}
      <div className="inventory-footer">
        <span>
          Mostrando {productosPaginados.length} de {productosFiltrados.length}{" "}
          productos
        </span>

        <Pagination
          page={paginaActual}
          totalPages={totalPaginas}
          onPageChange={setPaginaActual}
        />
      </div>
      {modalAbierto && <ProductoModal onClose={cerrarModal} />}
    </div>
  );
}

export default Inventario;
