const categoriaRepository = require("../repositories/categoria.repository");

async function obtenerCategoriasHome() {
  const categorias = await categoriaRepository.obtenerCategoriasHome();

  return categorias;
}

async function obtenerCategoriasPaginadas(page, limit, search) {
  const pagina = Math.max(1, Number(page) || 1);
  const limite = Math.min(100, Math.max(1, Number(limit) || 10));
  const busqueda = String(search || "").trim();

  const categorias = await categoriaRepository.obtenerCategoriasPaginadas(
    pagina,
    limite,
    busqueda,
  );

  return categorias;
}
module.exports = {
  obtenerCategoriasHome,
  obtenerCategoriasPaginadas,
};
