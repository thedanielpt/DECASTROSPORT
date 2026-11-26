import {
    HORARIO_MORNING,
    HORARIO_AFTERNOON
} from "../modelo/datos.js";

/*** HORARIO MAÑANA ***/

export function autorellenarTablaMorning() {

    autorellenarTabla(".tabla-morning", HORARIO_MORNING);
}

/*** HORARIO TARDE ***/

export function autorellenarTablaAfternoon() {

    autorellenarTabla(".tabla-afternoon", HORARIO_AFTERNOON);
}

/*** FUNCION COMUN PARA RELLENAR TABLAS ***/

function autorellenarTabla(selector, horarios) {

    const tabla = document.querySelector(selector);

    if (!tabla) return;

    const celdasCabecera = tabla.querySelectorAll("thead tr th");
    const numeroCeldasCabecera = celdasCabecera.length - 1;

    const mostrar = window.innerWidth < 450 ? "✓" : "Open";

    const tbody = tabla.querySelector("tbody");

    if (!tbody) return;

    tbody.replaceChildren();

    horarios.forEach(horario => {

        const linea = document.createElement("tr");

        const hora = document.createElement("td");
        hora.textContent = horario;

        linea.appendChild(hora);

        for (let i = 0; i < numeroCeldasCabecera; i++) {

            const celda = document.createElement("td");
            celda.textContent = mostrar;

            linea.appendChild(celda);
        }

        tbody.appendChild(linea);
    });
}