import { httpRequest } from "./httpService";

export function obtenerSubcategoriasPorCategoria(
  categoriaId,
  page = 1,
  limit = 10,
  search = "",
) {
  const params = new URLSearchParams({
    page,
    limit,
    search,
  });

  return httpRequest(
    `/subcategorias/categoria/${categoriaId}?${params.toString()}`,
  );
}
