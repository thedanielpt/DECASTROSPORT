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

// Modelo
import { construirCatalogo } from "./modelo/modelo.js";
import { DATOS_API } from "./modelo/datos.js";

// Demostraciones
import { ejecutarDemostracion } from "./demo.js";

const btn_IMC = document.getElementById("btn-IMC");
const btn_FMC = document.getElementById("btn-FMC");
const btn_edad = document.getElementById("btn-edad");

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

    if (!btn_IMC){
        throw new Error("No se pudo obtener el btn_IMC");
    }

    btn_IMC.addEventListener("click", mostrarIMC);

    if (!btn_FMC){
        throw new Error("No se pudo obtener el btn_FMC");
    }

    btn_FMC.addEventListener("click", mostrarFMC);

    if (!btn_edad){
        throw new Error("No se pudo obtener el btn_edad");
    }

    btn_edad.addEventListener("click", mostrarEdad);

    /*** EVENTO DEL FORMULARIO ***/

    document.getElementById("form-contacto")?.addEventListener("submit", (event) => {

        if (!mostrarValidacionForm()) {
            event.preventDefault();
        }
    });
    
}

function ejecutarPruebas() {
    const { validos: catalogo, rechazados } = construirCatalogo(DATOS_API);

    ejecutarDemostracion({ catalogo, rechazados });
}

ejecutarPruebas();

//main();