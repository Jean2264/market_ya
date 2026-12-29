const pool = require("../config/database");

async function obtenerSubcategoriasPorCategoria(
  categoriaId,
  page,
  limit,
  search,
) {
  const offset = (page - 1) * limit;

  const subcategoriaResult = await pool.query(
    `
    SELECT
      idsubcategoria,
      categoriaid,
      nombre
    FROM subcategoria
    WHERE estado = TRUE
      AND categoriaid = $1
     AND unaccent(nombre) ILIKE unaccent($2)
    ORDER BY orden ASC, nombre ASC
    LIMIT $3
    OFFSET $4
    `,
    [categoriaId, `%${search}%`, limit, offset],
  );

  const countResult = await pool.query(
    `
    SELECT COUNT(*) AS total
    FROM subcategoria
    WHERE estado = TRUE
      AND categoriaid = $1
     AND unaccent(nombre) ILIKE unaccent($2)
    `,
    [categoriaId, `%${search}%`],
  );

  const total = Number(countResult.rows[0].total);

  return {
    data: subcategoriaResult.rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

module.exports = {
  obtenerSubcategoriasPorCategoria,
};
