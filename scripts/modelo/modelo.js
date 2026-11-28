/** MODELO · ALUMNADO · SOLO EDITAR ESTE ARCHIVO
 * Trabaja los TODO en orden. NO borres los export ni cambies los nombres.
 * Cuando una prueba falle, lee qué esperaba antes de pedir ayuda.
 */
import { crearFormateadorMoneda, redondear } from "../utils/numeros.js";

// PASO 1 · Configuración y validaciones
export const CONFIG = Object.freeze({ iva: 0.21, descuentoMaximo: 0.9, locale: "es-ES", moneda: "EUR" });
export const formatearMoneda = crearFormateadorMoneda(CONFIG.locale, CONFIG.moneda);
const PATRON_SKU = /^[A-Z]{3}-\d{4}$/;
export class ErrorValidacion extends Error {
  constructor(campo, mensaje) {
    super(mensaje);
    this.name = "ErrorValidacion";
    this.campo = campo;
  }
}
function exigirTexto(campo, valor, longitudMinima = 2) {
  // TODO 1A: si no es string o tiene pocos caracteres tras trim(), lanzar ErrorValidacion(campo, mensaje).
  if (typeof valor != "string" || valor.trim().length < longitudMinima){
    throw new ErrorValidacion(campo, `${campo} necesita ${longitudMinima}`);
  }
}
function exigirNumeroNoNegativo(campo, valor) {
  // TODO 1B: typeof number, Number.isFinite(valor) y valor >= 0.
    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0){
      throw new ErrorValidacion(campo, `${campo} es un numero negativo`);
    }
}


function exigirEnteroPositivo(campo, valor) {
  // TODO 1C: Number.isInteger(valor) y valor > 0.
  if (!Number.isInteger(valor) || valor <= 0){
    throw new ErrorValidacion(campo, `${campo}, no es un numero positivo`)
  }
}
function exigirEnteroNoNegativo(campo, valor) {
  // TODO 1D: Number.isInteger(valor) y valor >= 0.
  if (!Number.isInteger(valor) || valor < 0){
    throw new ErrorValidacion(campo, `${campo}, es un numero negativo`);
  }

}



// PASO 2 · Producto
export class Producto {
  #sku; #nombre; #precio; #stock;
  constructor({ sku, nombre, precio, stock = 0 }) {
    
    // TODO 2A: comprobar PATRON_SKU.test(sku) y guardar #sku.
    if(typeof sku !== "string" || !PATRON_SKU.test(sku)){
      throw new ErrorValidacion("sku", `${sku} no es valida`)
    }
    this.#sku = sku;
    // TODO 2B: asignar this.nombre y this.precio para pasar por los setters.
    this.nombre = nombre;
    this.precio = precio;
    // TODO 2C: validar stock y guardar #stock.
    exigirEnteroNoNegativo("stock", stock);
    this.#stock = stock; 
  }
  get sku() { return this.#sku; }
  get nombre() { return this.#nombre; }
  set nombre(valor) {
    // TODO 2D: validar con exigirTexto y guardar valor.trim().
    exigirTexto("nombre", valor);

    this.#nombre = valor.trim();
  }
  get precio() { return this.#precio; }
  set precio(valor) {
    // TODO 2E: validar ANTES de guardar.
    exigirNumeroNoNegativo("precio", valor);

    this.#precio = valor;
  }
  get stock() { return this.#stock; }
  hayStock(cantidad = 1) {
    // TODO 2F: devolver booleano comparando cantidad y #stock.
    return this.#stock >= cantidad;
  }
  reponer(cantidad) {
    // TODO 2G: validar entero positivo y aumentar #stock.
    exigirEnteroPositivo("stock", cantidad)

    this.#stock += cantidad;
  }
  retirar(cantidad) {
    // TODO 2H: validar; si no hay stock, ErrorValidacion('stock', mensaje); si hay, restar.
    exigirEnteroPositivo("stock", cantidad);

    if (!this.hayStock(cantidad)) {
      throw new ErrorValidacion("stock", `No se puede retirar, porque no hay stock suficiente disponible`)
    };

    this.#stock -= cantidad;
  }
  precioConIVA() {
    // TODO 2I: redondear(precio * (1 + CONFIG.iva)).
    return redondear(this.precio * (1 + CONFIG.iva));
  }
  resumen() {
    // TODO 2J: devolver texto con nombre, sku y formatearMoneda(this.precioConIVA()).
    return `Nombre del producto: ${this.#nombre} \n SKU del producto: ${this.#sku} \n 
    Precio del producto: ${formatearMoneda(this.precioConIVA())}`;
  }
  toJSON() {
    // TODO 2K: devolver objeto literal con sku, nombre, precio y stock.
    return {'sku': this.#sku, 'nombre': this.#nombre, 'precio': this.#precio, 'stock': this.#stock};
  }
}

// PASO 3 · Herencia
export class ProductoRebajado extends Producto {
  #descuento;
  constructor(datos) {
    super(datos);
    // TODO 3A: validar descuento > 0 y <= CONFIG.descuentoMaximo, finito; guardar #descuento.
    const { descuento } = datos;

    if (typeof descuento !== "number" ||!Number.isFinite(descuento) || descuento <= 0 ||
        descuento > CONFIG.descuentoMaximo) {

        throw new ErrorValidacion("descuento", "El descuento no es valido");
    }

    this.#descuento = descuento;
  }
  get descuento() { return this.#descuento; }
  precioConIVA() {
    // TODO 3B: redondear(super.precioConIVA() * (1 - this.#descuento)).
    return redondear(super.precioConIVA() * (1- this.#descuento));
  }
  resumen() {
    // TODO 3C: ampliar super.resumen() con [-15 %] (según descuento).
    return super.resumen() + ` [-${this.#descuento * 100} %]`;
  }
  toJSON() {
    // TODO 3D: devolver {...super.toJSON(), descuento: this.#descuento}.
    return{...super.toJSON(), descuento: this.#descuento};
  }
}

// PASO 4 · Carrito
export class Carrito {
  #lineas = [];
  #buscarLinea(sku) {
    // TODO 4A: find sobre #lineas, comparando producto.sku.
    return this.#lineas.find(linea => linea.producto.sku === sku);
  }
  agregar(producto, cantidad = 1) {
    
    // TODO 4B: validar instanceof Producto y cantidad positiva.
    if (!(producto instanceof Producto)){
      throw new ErrorValidacion("producto", "El producto no es valido");
    }
    
    exigirEnteroPositivo("cantidad", cantidad);

    const linea = this.#buscarLinea(producto.sku);

    // TODO 4C: sumar cantidad existente, comprobar stock TOTAL, actualizar o push.
    let cantidadTotal = cantidad;

  if (linea) {
      cantidadTotal += linea.cantidad;
  }

  const productoActual = linea ? linea.producto : producto;

  if (!productoActual.hayStock(cantidadTotal)) {
      throw new ErrorValidacion("stock", "No hay stock suficiente");
  }

  if (linea) {
      linea.cantidad = cantidadTotal;
  } else {
      this.#lineas.push({producto, cantidad});
  }
  }
  quitar(sku) {
    // TODO 4D: findIndex y splice; si no existe, ErrorValidacion('sku', mensaje).
    const indice = this.#lineas.findIndex(
        linea => linea.producto.sku === sku
    );

    if (indice === -1) {
        throw new ErrorValidacion("sku", "El producto no existe");
    }

    this.#lineas.splice(indice, 1);
  }
  vaciar() {
    // TODO 4E: dejar #lineas vacío.
    this.#lineas = [];
  }
  get lineas() {
    // TODO 4F: copia del array Y de cada registro {producto, cantidad}.
    return this.#lineas.map(linea => ({...linea}));
  }
  get unidades() {
    // TODO 4G: reduce sumando cantidades.
    return this.#lineas.reduce((acumulador, linea) => acumulador + linea.cantidad, 0);
  }
  get total() {
    // TODO 4H: reduce con producto.precioConIVA() * cantidad y redondear.
    return redondear( this.#lineas.reduce( (acumulador, linea) =>
      acumulador + linea.producto.precioConIVA() * linea.cantidad, 0 ));
  }
  resumen() {
    // TODO 4I: si vacío '(carrito vacío)'; si no, líneas y TOTAL.
    if (this.#lineas.length === 0) {
        return "(carrito vacío)";
    }

    const texto = this.#lineas.map(linea =>
        `${linea.producto.nombre} x ${linea.cantidad}: ${ formatearMoneda(
              linea.producto.precioConIVA() * linea.cantidad) }` ).join("\n");

    return texto + `\nTOTAL: ${formatearMoneda(this.total)}`;
  }
  confirmarCompra() {
    // TODO 4J: si vacío, error; PASADA 1 comprobar todas las líneas.
    if (this.#lineas.length === 0) {
        throw new ErrorValidacion("La cesta esta vacia");
    }

    // Primera pasada: comprobar stock
    this.#lineas.forEach(linea => {

        if (!linea.producto.hayStock(linea.cantidad)) {
            throw new ErrorValidacion("stock", "No hay stock suficiente");
        }

    });
    // TODO 4K: guardar {unidades,total}; PASADA 2 retirar; vaciar y devolver resumen.

    const resultado = {unidades: this.unidades,total: this.total};

    // Segunda pasada: retirar stock
    this.#lineas.forEach(linea => { linea.producto.retirar(linea.cantidad); });

    this.vaciar();

    return resultado;
  }
}

// PASO 5 · Datos API
export function crearProducto(registroApi) {
  // TODO 5A: validar que sea objeto no null.
  if (typeof registroApi !== "object" || registroApi === null ||
    Array.isArray(registroApi)) {

    throw new ErrorValidacion("registro", "Registro no válido");
  }
  // TODO 5B: mapear name->nombre, price->precio, discount->descuento.
  const datos = { sku: registroApi.sku, nombre: registroApi.name,
    precio: registroApi.price, stock: registroApi.stock };
  // TODO 5C: devolver Producto o ProductoRebajado según exista discount.

  if ("discount" in registroApi) {
        return new ProductoRebajado({
            ...datos,
            descuento: registroApi.discount
        });
    }

    return new Producto(datos);
}
export function construirCatalogo(registrosApi) {
  const validos = [];
  const rechazados = [];
  const skusVistos = new Set();
  // TODO 5D: recorrer con forEach((registro, indice) => {...}).
  // TODO 5E: try/catch DENTRO; crearProducto, detectar duplicados, guardar válido.
  // TODO 5F: si ErrorValidacion, push {indice, sku, motivo}; si otro error, throw error.

  registrosApi.forEach((registro, indice) => {

    try {

      const producto = crearProducto(registro);

      if (skusVistos.has(producto.sku)) {
          throw new ErrorValidacion("sku", "SKU duplicado");
      }

      skusVistos.add(producto.sku);

      validos.push(producto);

    } catch (error) {

      if (!(error instanceof ErrorValidacion)) {
          throw error;
      }

      rechazados.push({
          indice: indice,
          sku: registro?.sku ?? "(sin sku)",
          motivo: error.message
      });
    }});
    
  return { validos, rechazados };
}
