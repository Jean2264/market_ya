const subcategoriaService = require("../services/subcategoria.service");

async function obtenerSubcategoriasPorCategoria(req, res) {
  try {
    const { categoriaId } = req.params;
    const { page, limit, search } = req.query;

    const resultado =
      await subcategoriaService.obtenerSubcategoriasPorCategoria(
        categoriaId,
        page,
        limit,
        search,
      );

    res.json(resultado);
  } catch (error) {
    console.error("Error al obtener subcategorías:", error);

    res.status(500).json({
      mensaje: "Error al obtener subcategorías",
    });
  }
}

module.exports = {
  obtenerSubcategoriasPorCategoria,
};
