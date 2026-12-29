const subcategoriaRepository = require("../repositories/subcategoria.repository");

async function obtenerSubcategoriasPorCategoria(
  categoriaId,
  page,
  limit,
  search,
) {
  const id = Number(categoriaId);
  const pagina = Math.max(1, Number(page) || 1);
  const limite = Math.min(100, Math.max(1, Number(limit) || 10));
  const busqueda = String(search || "").trim();

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("ID de categoría inválido");
  }

  return await subcategoriaRepository.obtenerSubcategoriasPorCategoria(
    id,
    pagina,
    limite,
    busqueda,
  );
}

module.exports = {
  obtenerSubcategoriasPorCategoria,
};
