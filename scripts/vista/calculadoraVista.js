import {
    calcularIMC,
    calcularFMC,
    calcularEdad
} from "../controlador/calculadoraController.js";

/*** CALCULADORA IMC ***/

export function mostrarIMC() {

    const kilos = parseFloat(document.getElementById("kilos").value);
    const estatura = parseFloat(document.getElementById("estatura").value);
    const respuesta = document.getElementById("response-text-IMC");

    try {
        const imc = calcularIMC(kilos, estatura);

        respuesta.textContent = "Tu IMC es " + imc.toFixed(2);

        colorearRangoDelImc(imc);

    } catch (error) {
        respuesta.textContent = error.message;
    }
}

/*** CALCULADORA FMC ***/

export function mostrarFMC() {

    const edad = parseFloat(document.getElementById("edad").value);
    const sexo = document.getElementById("sexo").value;
    const respuesta = document.getElementById("response-text-FMC");

    try {

        const fmc = calcularFMC(edad, sexo);

        respuesta.textContent = "Tu FMC es " + fmc.toFixed(2);

    } catch (error) {

        respuesta.textContent = error.message;
    }
}

/*** CALCULADORA EDAD ***/

export function mostrarEdad() {

    const nacimiento = parseInt(document.getElementById("edad-categoria").value);
    const respuesta = document.getElementById("respuesta-edad");

    try {
        const edad = calcularEdad(nacimiento);

        respuesta.textContent = "Tu edad es " + edad;

        colorearRangoDeEdad(edad);

    } catch (error) {
        respuesta.textContent = error.message;
    }
}

/*** COLOREAR RANGO IMC ***/

function colorearRangoDelImc(imc) {

    const lista = document.querySelectorAll("#lista-IMC li");

    colorearRango(lista, imc);
}

/*** COLOREAR RANGO EDAD ***/

function colorearRangoDeEdad(edad) {

    const lista = document.querySelectorAll("#lista-edad li");

    colorearRango(lista, edad);
}

/*** FUNCION COMUN PARA COLOREAR RANGOS ***/

function colorearRango(lista, valor) {

    lista.forEach(elemento => {
        elemento.style.color = "black";
    });

    for (const elemento of lista) {

        const min = Number(elemento.dataset.min);
        const max = Number(elemento.dataset.max);

        if (
            (elemento.dataset.min === undefined || valor >= min) &&
            (elemento.dataset.max === undefined || valor < max)
        ) {
            elemento.style.color = "#E8590C";
            break;
        }
    }
}