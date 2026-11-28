import {
    Carrito,
    formatearMoneda
} from "../modelo/modelo.js";

const carrito = new Carrito();


/*** AGREGAR PRODUCTO ***/

export function agregarProducto(producto) {

    carrito.agregar(producto, 1);

    return producto.nombre + " añadido al carrito";
}


/*** OBTENER CARRITO ***/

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

    return "Producto eliminado del carrito";
}


/*** VACIAR CARRITO ***/

export function vaciarCarrito() {

    carrito.vaciar();

    return "Carrito vaciado";
}


/*** OBTENER TOTAL ***/

export function obtenerTotal() {

    return carrito.total;
}


/*** OBTENER UNIDADES ***/

export function obtenerUnidades() {

    return carrito.unidades;
}


/*** CONFIRMAR COMPRA ***/

export function confirmarCompra() {

    const resultado = carrito.confirmarCompra();

    return `Compra realizada: ${resultado.unidades} unidades. Total: ${formatearMoneda(resultado.total)}`;
}