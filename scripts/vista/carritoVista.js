import { obtenerCarrito, quitarProducto } from "../controlador/carritoController.js";

/*** PINTAR CARRITO ***/

export function pintarCarrito(actualizarTienda) {

    const lista = document.getElementById("lineas-carrito");

    if (!lista) {
        return;
    }

    lista.innerHTML = "";

    const lineas = obtenerCarrito();

    for (const linea of lineas) {

        // Contenedor
        const li = document.createElement("li");
        li.className = "linea";

        // Nombre y cantidad
        const nombre = document.createElement("span");

        nombre.textContent =
            linea.producto.nombre + " x " + linea.cantidad;

        // Botón quitar
        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = "Quitar";
        boton.className = "boton-secundario";

        boton.addEventListener("click", () => {

            quitarProducto(linea.producto.sku);

            actualizarTienda();
        });

        // Añadir elementos
        li.appendChild(nombre);
        li.appendChild(boton);

        lista.appendChild(li);
    }
}