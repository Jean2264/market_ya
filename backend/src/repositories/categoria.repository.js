const pool = require("../config/database");

async function obtenerCategoriasHome() {
  const result = await pool.query(
    `
        SELECT *
        FROM Categoria
        WHERE MostrarEnHome = TRUE
         AND Estado= TRUE
        ORDER BY OrdenHome ASC
        `,
  );

  return result.rows;
}

async function obtenerCategoriasPaginadas(page, limit, search) {
  const offset = (page - 1) * limit;

  const categoriaResult = await pool.query(
    `
    SELECT idcategoria, nombre
    FROM categoria
    WHERE estado= TRUE
   AND unaccent(nombre) ILIKE unaccent($1)
    ORDER BY nombre ASC
    LIMIT $2
    OFFSET $3
    `,
    [`%${search}%`, limit, offset],
  );

  const countResult = await pool.query(
    `
    SELECT COUNT(*) AS total 
    FROM categoria
    WHERE estado= TRUE
    AND nombre ILIKE $1
    `,
    [`%${search}%`],
  );

  const total = Number(countResult.rows[0].total);

  return {
    data: categoriaResult.rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

module.exports = {
  obtenerCategoriasHome,
  obtenerCategoriasPaginadas,
};
