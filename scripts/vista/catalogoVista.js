import { obtenerCatalogo } from "../controlador/catalogoControlador.js";


/*** PINTAR PRODUCTOS ***/

export function pintarCatalogo(catalogo) {

    const lista = document.getElementById("catalogo");

    if (!lista) {
        return;
    }

    lista.innerHTML = "";

    for (const producto of catalogo) {

        const li = document.createElement("li");

        li.textContent = producto.resumen();

        lista.appendChild(li);
    }
}


/*** CARGAR TIENDA ***/

export function cargarTienda() {

    const { validos } = obtenerCatalogo();

    pintarCatalogo(validos);
}