import { validarForm } from "../controlador/formularioController.js";

export function mostrarValidacionForm() {

    const textarea = document.getElementById("form-mensaje");
    const parrafoInformativo = document.getElementById("mensaje-informativo");

    if (!textarea || !parrafoInformativo) return false;

    try {

        validarForm(textarea.value);

        textarea.setCustomValidity("");
        parrafoInformativo.textContent = "";

        return true;

    } catch (error) {

        textarea.setCustomValidity(error.message);
        parrafoInformativo.textContent = "Formulario no enviado";

        textarea.reportValidity();

        return false;
    }
}