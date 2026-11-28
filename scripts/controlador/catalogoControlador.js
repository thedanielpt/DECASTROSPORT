import { construirCatalogo } from "../modelo/modelo.js";
import { DATOS_API } from "../modelo/datos.js";

export function obtenerCatalogo() {

    return construirCatalogo(DATOS_API);
}