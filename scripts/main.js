//Imports utilizados
import { insertarHeader } from "./vista/header.js";
import { insertarFooter } from "./vista/footer.js";

// MAPA DE DEPENDENCIAS (la flecha significa "importa de"):
//  *
//  *      main.js ──┬──► controlador ──► modelo ──► utils
//  *                ├──► vista ────────► modelo
//  *                │        └─────────► utils
//  *                └──► demo ─────────► modelo, utils
//  *
//  *      (No hay ninguna flecha entre vista y controlador.)

//Calendario

//const { createElement } = require("react");

//Rellena el calendario con la fecha de hoy en dias, mes y año
function cargarCalendario(){
    const date = new Date();
    const meses = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];

    document.querySelector(".cal-anio").innerHTML = date.getFullYear();
    document.querySelector(".cal-mes").innerHTML = meses[date.getMonth()];
    document.querySelector(".cal-dia").innerHTML = date.getDate();
}

//Calculadora de IMC

function colorearRangoDelIcm(imc){

    let lista = document.querySelectorAll("#lista-IMC li");

    lista.forEach(elemento => {
        elemento.style.color = "black";
    });

    switch (true) {
        case imc < Number(lista[0].dataset.max):
            lista[0].style.color = "#E8590C";
            break;

        case imc < Number(lista[1].dataset.max):
            lista[1].style.color = "#E8590C";
            break;

        case imc < Number(lista[2].dataset.max):
            lista[2].style.color = "#E8590C";
            break;

        case imc < Number(lista[3].dataset.max):
            lista[3].style.color = "#E8590C";
            break;

        case imc < Number(lista[4].dataset.max):
            lista[4].style.color = "#E8590C";
            break;

        case imc < Number(lista[5].dataset.max):
            lista[5].style.color = "#E8590C";
            break;

        case imc < Number(lista[6].dataset.max):
            lista[6].style.color = "#E8590C";
            break;

        case imc > Number(lista[7].dataset.min):
            lista[7].style.color = "#E8590C";
            break;
    }
}

//Calcula el IMC para 
function calcularIMC(){

    let kilos = parseFloat(document.getElementById("kilos").value);
    let estatura = parseFloat(document.getElementById("estatura").value);

    if(isNaN(kilos) || isNaN(estatura)){
        document.getElementById("response-text-IMC").innerHTML = "Tienes que introducir valores numericos";
        return;
    }

    if (kilos <= 0 || estatura <= 0){
        document.getElementById("response-text-IMC").innerHTML = "No puede haber ningun numero menos que cero";
        return;
    }

    //se pasa a metros
    estatura = (estatura / 100)

    //Se hace la raiz cuadrada de estatura y se divide en kilos
    let imc = kilos / (estatura ** 2);

    document.getElementById("response-text-IMC").innerHTML = "Tu IMC es "+imc.toFixed(2);
    colorearRangoDelIcm(imc);
}

//Calculadora de FMC

function calcularFMC(){

    let edad = parseFloat(document.getElementById("edad").value);
    let sexo = document.getElementById("sexo").value;

    let calculo;
    let porcentajeFMC;

    if (isNaN(edad)) {
        document.getElementById("response-text-FMC").innerHTML =
            "Tienes que introducir valores numéricos";
        return;
    }

    switch (sexo) {

        //Falta saber la frecuencia cardiaca

        case "hombre":
            calculo = 208 - (0.7 * edad);
            porcentajeFMC = (frecuenciaActual / calculo) * 100;
            break;

        case "mujer":
            calculo = 206 - (0.88 * edad);
            porcentajeFMC = (frecuenciaActual / calculo) * 100;
            break;

        default:
            document.getElementById("response-text-FMC").innerHTML = "Selecciona un sexo";
            return;
    }

    document.getElementById("response-text-FMC").innerText = "Tu FMC es " + calculo.toFixed(2);
}

//Calcular edad

function calcularEdad() {
    debugger;    let cuandoNacio = parseInt(document.getElementById("edad-categoria").value);

    if (isNaN(cuandoNacio)) {
        document.getElementById("respuesta-edad").textContent = "Error en el número";
        return;
    }

    let fecha = new Date();
    let anosPersona = fecha.getFullYear() - cuandoNacio;

    document.getElementById("respuesta-edad").textContent = "Tu edad es " + anosPersona;
    colorearRangoDeEdad(anosPersona);
}

function colorearRangoDeEdad(edad){

    let lista = document.querySelectorAll("#lista-edad li");

    lista.forEach(elemento => {
        elemento.style.color = "black";
    });

    switch (true) {
        case edad < Number(lista[0].dataset.max):
            lista[0].style.color = "#E8590C";
            break;

        case edad < Number(lista[1].dataset.max):
            lista[1].style.color = "#E8590C";
            break;

        case edad < Number(lista[2].dataset.max):
            lista[2].style.color = "#E8590C";
            break;

        case edad < Number(lista[3].dataset.max):
            lista[3].style.color = "#E8590C";
            break;

        case edad < Number(lista[4].dataset.max):
            lista[4].style.color = "#E8590C";
            break;

        case edad >= Number(lista[5].dataset.min):
            lista[5].style.color = "#E8590C";
            break;
    }
}

//Horario mañana

function autorellenarTablaMorning(){

    let horario = ["9:00 - 11:00", "11:00 - 13:00", "13:00 - 15:00"];

    const celdasTbody = document.querySelectorAll(".tabla-morning thead tr th");

    //Se le pone -1 ya que la hora tambien cuenta, por lo tanto, se hara como si no contase el th de hora
    const numeroCeldasCabecera = celdasTbody.length -1; 

    const mostrar = window.innerWidth < 450 ? "✓" : "Open";

    const tbody = document.querySelector(".tabla-morning tbody");

    if (tbody) {
        horario.forEach(horario =>{

            const linea = document.createElement("tr");

            const hora = document.createElement("td");
            hora.textContent = horario;
            linea.appendChild(hora);

            for (let i = 0; i < numeroCeldasCabecera; i++){
                const celda = document.createElement("td");
                celda.textContent = mostrar;
                linea.appendChild(celda);
            }

            tbody.appendChild(linea);
        });
    }
}

//Horario tarde

function autorellenarTablaAfternoon(){

    let horario = ["16:00 - 17:00", "17:00 - 18:00", "18:00 - 19:00", "19:00 - 20:00", "20:00 - 21:00"];

    const celdasTbody = document.querySelectorAll(".tabla-afternoon thead tr th");

    //Se le pone -1 ya que la hora tambien cuenta, por lo tanto, se hara como si no contase el th de hora
    const numeroCeldasCabecera = celdasTbody.length -1;

    const mostrar = window.innerWidth < 450 ? "✓" : "Open";

    const tbody = document.querySelector(".tabla-afternoon tbody");

    tbody.replaceChildren();

    if (tbody){
        horario.forEach(horario =>{

            const linea = document.createElement("tr");

            const hora = document.createElement("td");
            hora.textContent = horario;
            linea.appendChild(hora);

            for (let i = 0; i < numeroCeldasCabecera; i++){
                const celda = document.createElement("td");
                celda.textContent = mostrar;
                linea.appendChild(celda);
            }

            tbody.appendChild(linea);
        });
    }
}

function validarForm() {
    const textarea = document.getElementById("form-mensaje");
    const parrafoInformativo = document.getElementById("mensaje-informativo");

    if (textarea){
        if (textarea.value.length < 30) {
        textarea.setCustomValidity("Perdone, pero con esta información, no es suficiente, para poder ayudarle, desarrolle mejor, por favor");
        parrafoInformativo.textContent = "Formulario no enviado";
        } else {
            textarea.setCustomValidity("");
        }

        textarea.reportValidity();
    } else {
        parrafoInformativo.textContent = "Formulario no enviado";
        return;
    }
}

function main(){
    //Cargar header y footer
    insertarFooter();
    insertarHeader();

    //Calendario
    cargarCalendario();
    
    //Rellenar las tablas
    autorellenarTablaMorning();
    autorellenarTablaAfternoon();


}

main();