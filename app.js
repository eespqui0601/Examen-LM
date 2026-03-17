// -------------------------------------
// Gestión de pestañas (NO MODIFICAR)
// -------------------------------------

const tabButtons = document.querySelectorAll(".tab-button");
const panels = document.querySelectorAll(".panel");

for (const button of tabButtons) {
    button.addEventListener("click", function () {
        const targetId = button.dataset.tab;

        for (const tabButton of tabButtons) {
            tabButton.classList.remove("active");
        }

        for (const panel of panels) {
            panel.classList.remove("active");
        }

        button.classList.add("active");
        document.getElementById(targetId).classList.add("active");
    });
}

// -------------------------------------
// 1. Adivina el número
// -------------------------------------

// TODO: Variables del juego
function getRandomInt(min, max) { //Función que devuelve un número Random.
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min) + min);
}

let numero = getRandomInt(1, 100); //Generar numero aleatorio.
let usuario = document.querySelector("#inputNumero").value; //Entrada del usuario. 
let counter; //Contador de intentos.
let anterior = []; //Array de numeros repetidos.

// TODO: Funciones del juego

document.querySelector("#btnReiniciarNumero").addEventListener("click", function (event) { //Detecta cuando se hace click en el boton de reiniciar. 
    numero = 0; //Generar numero aleatorio.
    counter = 0; //Pone el contador a cero.
    anterior.length = 0; //Pone el número guardado de vuelta a cero.
    document.querySelector("#intentosNumero").innerHTML = counter; //Imprime el contador vacio.
    document.querySelector("#mensajeNumero").innerHTML = ''; //Vacia los mensajes sobre el número convitiendolos en una cadena vacia. 
});

// TODO: Eventos del juego
document.querySelector("#btnComprobarNumero").addEventListener("click", function (event) { //Detecta cuando se hace click en el boton de comprobar los numeros. 
    counter++; //Le suma uno al contador de intentos. 
    if(usuario < 1 || usuario > 100) { //Comprueba que el número introducido por el usuario este entre 1 y 100.
        document.querySelector("#mensajeNumero").innerHTML = 'El número introducido esta fuera de rango (1-100).'; //Muestra un mensaje de error.
    }
    else if (usuario === anterior) { //Comprueba que el número introducido por el usuario no este repetido. 
        document.querySelector("#mensajeNumero").innerHTML = 'El número esta repetido, por favor introduzca otro número.';
        counter--; //Resta lo que se acaba de sumar para que el número repetido no cuente como intento valido en el contador.
    }
    else {
        if (usuario < numero) { //Comprueba si el numero introducido es menor que el numero aleatorio. 
            document.querySelector("#intentosNumero").innerHTML = counter; //Imprime el contador de intentos. 
            document.querySelector("#mensajeNumero").innerHTML = 'El número introducido es más pequeño que el número que buscas.'; //Muestra un mensaje.
            if (usuario - numero > 20) { //Comprueba si se aleja por 20 unidades o mas. 
                 document.querySelector("#mensajeNumero").innerHTML = 'Frío, frío.'; //Devuelve una pista.
            }
            else if (usuario - numero >= 10 || usuario - numero <= 20) { //Comprueba si se aleja por un numero de unidades entre 10 y 20.
                document.querySelector("#mensajeNumero").innerHTML = 'Caliente! Caliente!.'; //Devuelve una pista.
            }
            else if (usuario - numero < 10) { //Comprueba si se aleja por menos de 10 unidades.
                document.querySelector("#mensajeNumero").innerHTML = 'Te quemas!!!.'; //Devuelve una pista. 
            }
        }
        else if (usuario === numero) { //Comprueba si el numero introducido es igual que el numero aleatorio. 
            document.querySelector("#intentosNumero").innerHTML = counter; 
            document.querySelector("#mensajeNumero").innerHTML = '¡¡¡¡Has acertado!!!!.';
        }
        else if (usuario > numero) { //Comprueba si el numero introducido es mayor que el numero aleatorio. 
            document.querySelector("#intentosNumero").innerHTML = counter; 
            document.querySelector("#mensajeNumero").innerHTML = 'El número introducido es más grande que el número que buscas.';
            if (usuario - numero > 20) {
                 document.querySelector("#mensajeNumero").innerHTML = 'Frío, frío.';
            }
            else if (usuario - numero >= 10 || usuario - numero <= 20) {
                document.querySelector("#mensajeNumero").innerHTML = 'Caliente! Caliente!.';
            }
            else if (usuario - numero < 10) {
                document.querySelector("#mensajeNumero").innerHTML = 'Te quemas!!!.';
            }
        }
    }
    anterior.push(usuario); //Guarada el numero introducido por el usuario para que no se repita. 
});

// -------------------------------------
// 2. Siete y medio
// -------------------------------------

// TODO: Variables del juego

// TODO: Funciones del juego

// TODO: Eventos del juego


// -------------------------------------
// 3. Piedra, papel o tijera
// -------------------------------------

// TODO: Variables del juego
let piedra = 0;
let papel = 0;
let tijera = 0;
let jugador; //Variable que guarda la elección del jugador.
let aleatorio = getRandomInt(1, 3);
let maquina;
let counterpart = 0; //Cuenta el numero de partidas.
let countervic = 0; //Cuenta el numero de victorias. 
let counterlos = 0; //Cuenta el numero de derrotas.
let counteremp = 0; //Cuenta el numero de empates. 

// TODO: Funciones del juego
document.querySelector("#btnPiedra").addEventListener("click", function (event) {
    counterpart++; //Suma uno al contador de partidas, ya que al seleccionar una opcion se empieza una partida. 
    jugador = "piedra";
});

document.querySelector("#btnPapel").addEventListener("click", function (event) {
    counterpart++;
    jugador = "papel";
});

document.querySelector("#btnTijera").addEventListener("click", function (event) {
    counterpart++;
    jugador =  "tijera";
});

// TODO: Eventos del juego
if (aleatorio === 1) { //Establece que es lo que ha elegido la maquina. 
    maquina = "piedra";
}
else if (aleatorio === 2) {
    maquina = "papel";
}
else if (aleatorio === 3) {
    maquina = "tijera";
}

document.querySelector("#eleccionJugador").innerHTML = jugador;
document.querySelector("#eleccionMaquina").innerHTML = maquina;

if ((jugador === "piedra" && maquina === "piedra") || (jugador === "papel" && maquina === "papel") || (jugador === "tijera" && maquina === "tijera")) { //Muestra empate.
    counteremp++; //Suma uno al contador de empates. 
    document.querySelector("#mensajePPT").innerHTML = 'Empate';
}
else if ((jugador === "piedra" && maquina === "tijera") || (jugador === "papel" && maquina === "piedra") || (jugador === "tijera" && maquina === "papel")) { //Muestra victoria del jugador.
    countervic++; //Suma uno al contador de victorias.
    document.querySelector("#mensajePPT").innerHTML = 'Victoria para el jugador';
}
else if ((jugador === "tijera" && maquina === "piedra") || (jugador === "piedra" && maquina === "papel") || (jugador === "papel" && maquina === "tijera")) { //Muestra victoria de la maquina.
    counterlos++; //Suma uno al contador de derrotas.
    document.querySelector("#mensajePPT").innerHTML = 'Victoria para la maquina';
}

document.querySelector("#totalPPT").innerHTML = counterpart;
document.querySelector("#ganadasPPT").innerHTML = countervic;
document.querySelector("#perdidasPPT").innerHTML = counterlos;
document.querySelector("#empatadasPPT").innerHTML = counteremp;