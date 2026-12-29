import { httpRequest } from "./httpService";

export function obtenerCategoriasHome() {
  return httpRequest("/categorias/home");
}

export function obtenerCategoriasPaginadas(page = 1, limit = 10, search = "") {
  const params = new URLSearchParams({
    page,
    limit,
    search,
  });

  return httpRequest(`/categorias?${params.toString()}`);
}
