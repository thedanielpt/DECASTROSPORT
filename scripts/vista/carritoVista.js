import { obtenerCarrito, obtenerTotal, obtenerUnidades, 
    quitarProducto } from "../controlador/carritoController.js";

import { formatearMoneda } from "../modelo/modelo.js";


/*** PINTAR CARRITO ***/

export function pintarCarrito(actualizarTienda) {

    const lista = document.getElementById("lineas-carrito");
    const total = document.getElementById("total");

    const btn_confirmar = document.getElementById("confirmar");
    const btn_vaciar = document.getElementById("vaciar");

    if (!lista || !total || !btn_confirmar || !btn_vaciar) {
        return;
    }

    const posicionScroll = lista.scrollTop;

    lista.innerHTML = "";

    const lineas = obtenerCarrito();

    // Carrito vacío
    if (obtenerUnidades() === 0) {

        const li = document.createElement("li");

        li.className = "vacio";
        li.textContent = "El carrito está vacío";

        lista.appendChild(li);
    }

    for (const linea of lineas) {

        // Contenedor
        const li = document.createElement("li");
        li.className = "linea";

        // Nombre y cantidad
        const nombre = document.createElement("span");

        nombre.textContent =
            linea.producto.nombre + " x " + linea.cantidad;

        // Importe
        const importe = document.createElement("span");
        importe.className = "linea__importe";

        importe.textContent = formatearMoneda(
            linea.producto.precioConIVA() * linea.cantidad
        );

        // Botón quitar
        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = "Quitar";
        boton.className = "boton-secundario";

        boton.addEventListener("click", () => {

            try {

                const mensaje = quitarProducto(linea.producto.sku);

                actualizarTienda();

                mostrarEstado(mensaje);

            } catch (error) {

                mostrarEstado(error.message, true);
            }
        });

        li.appendChild(nombre);
        li.appendChild(importe);
        li.appendChild(boton);

        lista.appendChild(li);
    }

    // Actualizar total
    total.textContent = "Total: " + formatearMoneda(obtenerTotal());

    // Desactivar botones si está vacío
    btn_confirmar.disabled = obtenerUnidades() === 0;
    btn_vaciar.disabled = obtenerUnidades() === 0;

    lista.scrollTop = posicionScroll;
}


/*** MOSTRAR ESTADO ***/

export function mostrarEstado(mensaje, esError = false) {

    const estado = document.getElementById("estado");

    if (!estado) {
        return;
    }

    estado.textContent = mensaje;

    estado.classList.toggle("estado--error", esError);
}