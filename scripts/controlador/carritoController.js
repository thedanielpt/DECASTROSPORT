import { Carrito } from "../modelo/modelo.js";

const carrito = new Carrito();


/*** AGREGAR PRODUCTO ***/

export function agregarProducto(producto) {

    carrito.agregar(producto, 1);
}


/*** OBTENER PRODUCTOS DEL CARRITO ***/

export function obtenerCarrito() {

    return carrito.lineas;
}

/*** OBTENER STOCK DISPONIBLE ***/

export function obtenerStockDisponible(producto) {

    const linea = carrito.lineas.find(
        linea => linea.producto.sku === producto.sku
    );

    const cantidad = linea ? linea.cantidad : 0;

    return producto.stock - cantidad;
}

/*** QUITAR PRODUCTO ***/

export function quitarProducto(sku) {

    carrito.quitar(sku);
}


/*** VACIAR CARRITO ***/

export function vaciarCarrito() {

    carrito.vaciar();
}