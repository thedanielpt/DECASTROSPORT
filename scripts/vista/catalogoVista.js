import { obtenerCatalogo } from "../controlador/catalogoControlador.js";

import {
    agregarProducto,
    obtenerStockDisponible,
    vaciarCarrito,
    confirmarCompra
} from "../controlador/carritoController.js";

import {
    pintarCarrito,
    mostrarEstado
} from "./carritoVista.js";

import {
    formatearMoneda,
    ProductoRebajado
} from "../modelo/modelo.js";


/*** PINTAR PRODUCTOS ***/

export function pintarCatalogo(catalogo) {

    const lista = document.getElementById("catalogo");

    if (!lista) {
        return;
    }

    const posicionScroll = lista.scrollTop;

    lista.innerHTML = "";

    for (const producto of catalogo) {

        // Contenedor
        const li = document.createElement("li");
        li.className = "producto-card";

        // Nombre
        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        // SKU
        const sku = document.createElement("p");
        sku.textContent = "SKU: " + producto.sku;

        // Precio
        const precio = document.createElement("p");
        precio.className = "producto-precio";

        precio.textContent =
            formatearMoneda(producto.precioConIVA());

        // Descuento
        if (producto instanceof ProductoRebajado) {

            precio.textContent +=
                ` (-${producto.descuento * 100} %)`;
        }

        // Stock disponible
        const disponible = obtenerStockDisponible(producto);

        const stock = document.createElement("p");
        stock.className = "producto-stock";
        stock.textContent = "Stock: " + disponible;

        if (disponible <= 0) {

            stock.textContent = "Agotado";
            stock.style.color = "#B42318";
        }

        // Botón añadir
        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "producto-boton";
        boton.textContent = "Añadir";

        boton.disabled = disponible <= 0;

        boton.addEventListener("click", () => {

            try {

                const mensaje = agregarProducto(producto);

                actualizarTienda(catalogo);

                mostrarEstado(mensaje);

            } catch (error) {

                mostrarEstado(error.message, true);
            }
        });

        // Añadir elementos
        li.appendChild(nombre);
        li.appendChild(sku);
        li.appendChild(precio);
        li.appendChild(stock);
        li.appendChild(boton);

        lista.appendChild(li);
    }

    lista.scrollTop = posicionScroll;
}


/*** ACTUALIZAR TIENDA ***/

function actualizarTienda(catalogo) {

    pintarCatalogo(catalogo);

    pintarCarrito(() => actualizarTienda(catalogo));
}


/*** CARGAR TIENDA ***/

export function cargarTienda() {

    const { validos: catalogo } = obtenerCatalogo();

    const btn_confirmar = document.getElementById("confirmar");
    const btn_vaciar = document.getElementById("vaciar");

    if (!btn_confirmar) {
        throw new Error("No se pudo obtener el botón confirmar");
    }

    if (!btn_vaciar) {
        throw new Error("No se pudo obtener el botón vaciar");
    }

    // Evento confirmar compra
    btn_confirmar.addEventListener("click", () => {

        try {

            const mensaje = confirmarCompra();

            actualizarTienda(catalogo);

            mostrarEstado(mensaje);

        } catch (error) {

            mostrarEstado(error.message, true);
        }
    });

    // Evento vaciar carrito
    btn_vaciar.addEventListener("click", () => {

        try {

            const mensaje = vaciarCarrito();

            actualizarTienda(catalogo);

            mostrarEstado(mensaje);

        } catch (error) {

            mostrarEstado(error.message, true);
        }
    });

    actualizarTienda(catalogo);
}