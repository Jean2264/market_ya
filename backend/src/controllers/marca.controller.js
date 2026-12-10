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

module.exports = {
  obtenerMarcasHome,
};
