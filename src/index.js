const textoInput = document.getElementById("texto");
const palabraInput = document.getElementById("palabra");
const btnBuscar = document.getElementById("btnBuscar");
const btnReemplazar = document.getElementById("btnReemplazar");
const reemplazo = document.getElementById("reemplazo");
const resultado = document.getElementById("resultado");
const resaltado = document.getElementById("resaltado");
const modificado = document.getElementById("modificado");

// Función para buscar 
const buscarPalabra = () => {
    const texto = textoInput.value;
    const palabra = palabraInput.value.trim();

    if (!palabra) {
        alert("Por favor ingresa una palabra, letra o carácter a buscar");
        return;
    }

    // Crea una expresión regular que busca las coincidencias
    const regex = new RegExp(palabra, "gi");
    const matches = texto.match(regex);
    const cantidad = matches ? matches.length : 0;
    resultado.textContent = `La palabra "${palabra}" aparece ${cantidad} veces.`;

    // Resalta las coincidencias 
    const textoConResaltado = texto.replace(regex, match => `<span class="highlight">${match}</span>`);
    resaltado.innerHTML = textoConResaltado;
    modificado.textContent = "";
};

// Función para reemplazar 
    const reemplazarPalabra = () => {
    const texto = textoInput.value;
    const palabra = palabraInput.value.trim();
    const nuevoTexto = reemplazo.value;

    if (!palabra) {
        alert("Primero ingresa la palabra a buscar");
        return;
    }

    if (!nuevoTexto) {
        alert("Escribe la palabra de reemplazo");
        return;
    }
    const regex = new RegExp(palabra, "gi");
    const textoModificado = texto.replace(regex, nuevoTexto);
    modificado.innerHTML = textoModificado.replace(
        new RegExp(nuevoTexto, "gi"),
        match => `<span class="highlight">${match}</span>`
    );

    resultado.textContent = `Se reemplazo "${palabra}" por "${nuevoTexto}".`;
};
btnBuscar.addEventListener("click", buscarPalabra);
btnReemplazar.addEventListener("click", reemplazarPalabra);
palabraInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") buscarPalabra();
});