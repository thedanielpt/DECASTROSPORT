// Calculadora de IMC
export function calcularIMC(kilos, estatura) {

    if (isNaN(kilos) || isNaN(estatura)) {
        throw new Error("Tienes que introducir valores numéricos");
    }

    if (kilos <= 0 || estatura <= 0) {
        throw new Error("Los números tienen que ser mayores que cero");
    }

    estatura = estatura / 100;

    return kilos / (estatura ** 2);
}

// Calculadora de FMC
export function calcularFMC(edad, sexo) {

    if (isNaN(edad) || edad <= 0) {
        throw new Error("Introduce una edad válida");
    }

    switch (sexo) {

        case "hombre":
            return 208 - (0.7 * edad);

        case "mujer":
            return 206 - (0.88 * edad);

        default:
            throw new Error("Selecciona un sexo");
    }
}

// Calculadora de edad
export function calcularEdad(cuandoNacio) {

    if (isNaN(cuandoNacio)) {
        throw new Error("Error en el número");
    }

    const fecha = new Date();

    return fecha.getFullYear() - cuandoNacio;
}