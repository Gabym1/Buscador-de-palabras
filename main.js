// Selección de elementos
const textoInput = document.getElementById("texto");
const palabraInput = document.getElementById("palabra");
const btnBuscar = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");
const textoResaltado = document.getElementById("textoResaltado");

// Función para buscar y resaltar la palabra
const buscarPalabra = () => {
    const texto = textoInput.value;
    const palabra = palabraInput.value.trim();

    if (!palabra) {
        alert("Por favor ingresa una palabra a buscar.");
        return;
    }

    // Expresión regular para buscar la palabra sin importar mayúsculas/minúsculas
    const regex = new RegExp(`\\b(${palabra})\\b`, "gi");

    // Contar coincidencias
    const matches = texto.match(regex);
    const cantidad = matches ? matches.length : 0;

    resultado.textContent = `La palabra "${palabra}" aparece ${cantidad} veces.`;

    // Resaltar palabras en el texto
    const textoConResaltado = texto.replace(regex, '<span class="highlight">$1</span>');
    textoResaltado.innerHTML = textoConResaltado;
};

// Evento click
btnBuscar.addEventListener("click", buscarPalabra);

// También se puede buscar al presionar Enter en el input de palabra
palabraInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") buscarPalabra();
});
