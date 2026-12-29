const pool = require("../config/database");

async function obtenerMarcasHome() {
  const result = await pool.query(
    `
        select nombre, imagen from marca WHERE estado= TRUE AND imagen != ''
        
        `,
  );

  return result.rows;
}

async function obtenerMarcasPaginadas(page, limit, search) {
  const offset = (page - 1) * limit;

  const marcasResult = await pool.query(
    `
      SELECT idmarca, nombre
      FROM marca
      WHERE estado = TRUE
      AND nombre ILIKE $1
      ORDER BY nombre ASC
      LIMIT $2
      OFFSET $3
    `,
    [`%${search}%`, limit, offset],
  );

  const countResult = await pool.query(
    `
      SELECT COUNT(*) AS total
      FROM marca
      WHERE estado = TRUE
      AND unaccent(nombre) ILIKE unaccent($1)
    `,
    [`%${search}%`],
  );

  const total = Number(countResult.rows[0].total);

  return {
    data: marcasResult.rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

module.exports = {
  obtenerMarcasHome,
  obtenerMarcasPaginadas,
};
