export function validarForm(mensaje) {

    if (mensaje.length < 30) {
        throw new Error(
            "Perdone, pero con esta información no es suficiente para poder ayudarle"
        );
    }

    return true;
}