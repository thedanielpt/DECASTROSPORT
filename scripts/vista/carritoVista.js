import { obtenerCarrito } from "../controlador/carritoController.js";


/*** PINTAR CARRITO ***/

export function pintarCarrito() {

    const lista = document.getElementById("lineas-carrito");

    if (!lista) {
        return;
    }

    lista.innerHTML = "";

    const lineas = obtenerCarrito();

    for (const linea of lineas) {

        const li = document.createElement("li");
        li.className = "linea";

        const nombre = document.createElement("span");

        nombre.textContent =
            linea.producto.nombre + " x " + linea.cantidad;

        li.appendChild(nombre);

        lista.appendChild(li);
    }
}