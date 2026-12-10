const marcaRepository = require("../repositories/marca.repository");

async function obtenerMarcasHome() {
  const marcas = await marcaRepository.obtenerMarcasHome();

  return marcas;
}

module.exports = {
  obtenerMarcasHome,
};
