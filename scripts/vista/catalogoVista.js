import { obtenerCatalogo } from "../controlador/catalogoControlador.js";
import { agregarProducto, obtenerStockDisponible } from "../controlador/carritoController.js";
import { pintarCarrito } from "./carritoVista.js";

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

    lista.innerHTML = "";

    for (const producto of catalogo) {

        // Crear card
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
        precio.textContent = formatearMoneda(producto.precioConIVA());

        // Descuento
        if (producto instanceof ProductoRebajado) {

            precio.textContent += ` (-${producto.descuento * 100} %)`;
        }

        // Stock
        const stock = document.createElement("p");
        stock.className = "producto-stock";
        stock.textContent = "Stock: " + obtenerStockDisponible(producto);

        // Botón
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "producto-boton";
        boton.textContent = "Añadir";

        boton.disabled = obtenerStockDisponible(producto) <= 0;

        boton.addEventListener("click", () => {

            try {

                agregarProducto(producto);

                pintarCarrito();

                const disponible = obtenerStockDisponible(producto);

                stock.textContent = "Stock: " + disponible;

                boton.disabled = disponible <= 0;

                if (disponible <= 0) {

                    stock.textContent = "Agotado";
                    stock.style.color = "#B42318";
                }

            } catch (error) {

                console.error(error.message);
            }
        });

        // Añadir elementos a la card
        li.appendChild(nombre);
        li.appendChild(sku);
        li.appendChild(precio);
        li.appendChild(stock);
        li.appendChild(boton);

        lista.appendChild(li);
    }
}


/*** CARGAR TIENDA ***/

export function cargarTienda() {

    const { validos } = obtenerCatalogo();

    pintarCatalogo(validos);
    pintarCarrito();
}