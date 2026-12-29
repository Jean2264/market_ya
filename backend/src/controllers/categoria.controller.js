const categoriaService = require("../services/categoria.service");

async function obtenerCategoriasHome(req, res) {
  const categorias = await categoriaService.obtenerCategoriasHome();

  res.json(categorias);
}

async function obtenerCategoriasPaginadas(req, res) {
  try {
    const { page, limit, search } = req.query;

    const categorias = await categoriaService.obtenerCategoriasPaginadas(
      page,
      limit,
      search,
    );

    res.json(categorias);
  } catch (error) {
    console.error("Error al obtener categorias paginadas", error);

    res.status(500).json({
      mensaje: "Error al obtener categorias",
    });
  }
}

module.exports = {
  obtenerCategoriasHome,
  obtenerCategoriasPaginadas,
};
