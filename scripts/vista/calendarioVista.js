import { MESES } from "../modelo/datos.js";

export function cargarCalendario() {

    const date = new Date();

    const anio = document.querySelector(".cal-anio");
    const mes = document.querySelector(".cal-mes");
    const dia = document.querySelector(".cal-dia");

    if (!anio || !mes || !dia) return;

    anio.textContent = date.getFullYear();
    mes.textContent = MESES[date.getMonth()];
    dia.textContent = date.getDate();
}