// MAPA DE DEPENDENCIAS (la flecha significa "importa de"):
//  *
//  *      main.js ──┬──► controlador ──► modelo ──► utils
//  *                ├──► vista ────────► modelo
//  *                │        └─────────► utils
//  *                └──► demo ─────────► modelo, utils
//  *
//  *      (No hay ninguna flecha entre vista y controlador.)

// Componentes generales
import { insertarHeader } from "./vista/header.js";
import { insertarFooter } from "./vista/footer.js";

// Calendario
import { cargarCalendario } from "./vista/calendarioVista.js";

// Horarios
import {
    autorellenarTablaMorning,
    autorellenarTablaAfternoon
} from "./vista/horarioVista.js";

// Calculadoras
import {
    mostrarIMC,
    mostrarFMC,
    mostrarEdad
} from "./vista/calculadoraVista.js";

// Formulario
import { mostrarValidacionForm } from "./vista/formularioVista.js";

function main() {

    // Cargar header y footer
    insertarFooter();
    insertarHeader();

    // Calendario
    cargarCalendario();

    // Rellenar las tablas
    autorellenarTablaMorning();
    autorellenarTablaAfternoon();

    /*** EVENTOS DE LAS CALCULADORAS ***/

    document.getElementById("btn-IMC")
        ?.addEventListener("click", mostrarIMC);

    document.getElementById("btn-FMC")
        ?.addEventListener("click", mostrarFMC);

    document.getElementById("btn-edad")
        ?.addEventListener("click", mostrarEdad);

    /*** EVENTO DEL FORMULARIO ***/

    document.getElementById("form-contacto")
        ?.addEventListener("submit", (event) => {

            if (!mostrarValidacionForm()) {
                event.preventDefault();
            }
        });
}

main();