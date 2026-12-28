import { httpRequest } from "./httpService";

export function obtenerMarcasHome() {
  return httpRequest("/marcas/home");
}

export function obtenerMarcasPaginadas(page = 1, limit = 10, search = "") {
  const params = new URLSearchParams({
    page,
    limit,
    search,
  });

  return httpRequest(`/marcas?${params.toString()}`);
}
