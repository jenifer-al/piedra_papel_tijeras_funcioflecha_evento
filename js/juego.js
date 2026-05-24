const botonJugar = document.getElementById("jugar");
const cajaResultado = document.getElementById("resultado");

// 2. Función del juego
const juego = (e) => {
    // Leemos el valor del input en el momento del click
    const inputUno = parseInt(document.getElementById("eleccion").value);

    // Validación de rango
    if (isNaN(inputUno) || inputUno < 1 || inputUno > 3) {
        cajaResultado.innerText = "« Entiendo que no quieres jugar. Adiós »";
        return; // IMPORTANTE: Detiene el juego si el número está mal
    }

    // Generar número aleatorio para la máquina (1 a 3)
    const pc = Math.floor(Math.random() * 3) + 1;
    
    // Mapeo de números a palabras
    const opciones = { 1: "piedra", 2: "papel", 3: "tijera" };
    const yo = opciones[pc];
    const tu = opciones[inputUno];

    // Lógica del juego (Texto limpio sin errores de tipeo)
    let mensaje = "";
    
    if (pc === inputUno) {
        mensaje = `Yo ${yo} y tú ${tu}. ¡Es un empate!`;
    } else if (
        (inputUno === 1 && pc === 3) || // Piedra vence a tijera
        (inputUno === 2 && pc === 1) || // Papel vence a piedra
        (inputUno === 3 && pc === 2)    // Tijera vence a papel
    ) {
        mensaje = `Yo ${yo} y tú ${tu}. ¡Has ganado!`;
    } else {
        mensaje = `Yo ${yo} y tú ${tu}. ¡He ganado!`;
    }

    // Mostrar el resultado en el HTML
    cajaResultado.innerText = mensaje;
}

// 3. Escuchador de eventos (¡Corregido y cerrado!)
botonJugar.addEventListener("click", juego);









