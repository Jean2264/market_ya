import { httpRequest } from "./httpService";

export function obtenerMarcasHome() {
  return httpRequest("/marcas/home");
}
