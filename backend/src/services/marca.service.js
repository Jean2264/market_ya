const marcaRepository = require("../repositories/marca.repository");

async function obtenerMarcasHome() {
  const marcas = await marcaRepository.obtenerMarcasHome();

  return marcas;
}

async function obtenerMarcasPaginadas(page, limit, search) {
  const pagina = Math.max(1, Number(page) || 1);
  const limite = Math.min(100, Math.max(1, Number(limit) || 10));
  const busqueda = String(search || "").trim();

  const marcas = await marcaRepository.obtenerMarcasPaginadas(
    pagina,
    limite,
    busqueda,
  );

  return marcas;
}

module.exports = {
  obtenerMarcasHome,
  obtenerMarcasPaginadas,
};
