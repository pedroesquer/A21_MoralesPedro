const NACIONALIDADES_ACEPTADAS = [
    { key: 'AU', name: "Australia" },
    { key: 'BR', name: "Brasil" },
    { key: 'CA', name: "Canadá" },
    { key: 'CH', name: "Suiza" },
    { key: 'DE', name: "Alemania" },
    { key: 'DK', name: "Dinamarca" },
    { key: 'ES', name: "España" },
    { key: 'FI', name: "Finlandia" },
    { key: 'FR', name: "Francia" },
    { key: 'GB', name: "Reino Unido" },
    { key: 'IE', name: "Irlanda" },
    { key: 'IN', name: "India" },
    { key: 'IR', name: "Irán" },
    { key: 'MX', name: "México" },
    { key: 'NL', name: "Países Bajos" },
    { key: 'NO', name: "Noruega" },
    { key: 'NZ', name: "Nueva Zelanda" },
    { key: 'RS', name: "Serbia" },
    { key: 'TR', name: "Turquía" },
    { key: 'UA', name: "Ucrania" },
    { key: 'US', name: "Estados Unidos" }
];
window.onload = function () {
    const form = this.document.getElementsByTagName('form');
    const inputs = form[0].getElementsByTagName('input');
    const selects = form[0].getElementsByTagName('select');
    for (let input of inputs) {
        input.onfocus = resaltarDesresaltar;
        input.addEventListener('blur', resaltarDesresaltar);
        input.addEventListener('input', validarCampo)
    }

    for (let select of selects) {
        select.onfocus = resaltar;
        select.addEventListener('blur', noResaltar);
    }
    llenarNacionalidades();
}


function llenarNacionalidades() {
    const nacionalidad = document.getElementById('nationality');

    for (let { key, name } of NACIONALIDADES_ACEPTADAS) {
        const opcion = document.createElement('option');
        opcion.value = key;
        opcion.textContent = name;
        nacionalidad.appendChild(opcion);
    }


}

function resaltar(evento) {
    evento.target.classList.add('selected');
}

function noResaltar(evento) {
    const clase = evento.target.classList.contains('selected');
    if (clase) {
        evento.target.classList.remove('selected');
    }
}

function resaltarDesresaltar(evento) {
    evento.target.classList.toggle('selected');
}


function validarCampo(evento) {
    const REGEX_SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/;
    const input = evento.target;
    const valor = input.value.trim();
    let mensajeError = '';

    if (valor === '') {
        mensajeError = 'Este campo es obligatorio.';
    } else {
        if (input.id === 'first-name' || input.id === 'last-name') {
            if (!REGEX_SOLO_LETRAS.test(valor)) {
                mensajeError = 'Solo se permiten letras y espacios.';
            }
        }
    }

    const spanError = input.nextElementSibling;
    spanError.textContent = mensajeError;
}
