const marcaService = require("../services/marca.service");

async function obtenerMarcasHome(req, res) {
  try {
    const marcas = await marcaService.obtenerMarcasHome();

    res.json(marcas);
  } catch (error) {
    console.error("Error al obtener marcas:", error);

    res.status(500).json({
      mensaje: "Error al obtener las marcas",
    });
  }
}

async function obtenerMarcasPaginadas(req, res) {
  try {
    const { page, limit, search } = req.query;

    const marcas = await marcaService.obtenerMarcasPaginadas(
      page,
      limit,
      search,
    );

    res.json(marcas);
  } catch (error) {
    console.error("Error al obtener marcas paginadas:", error);

    res.status(500).json({
      mensaje: "Error al obtener las marcas",
    });
  }
}

module.exports = {
  obtenerMarcasHome,
  obtenerMarcasPaginadas,
};
