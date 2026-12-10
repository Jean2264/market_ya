const pool = require("../config/database");

async function obtenerMarcasHome() {
  const result = await pool.query(
    `
        select nombre, imagen from marca WHERE estado= TRUE AND imagen != ''
        
        `,
  );

  return result.rows;
}

module.exports = {
  obtenerMarcasHome,
};
