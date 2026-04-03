// === ADIVINA EL NÚMERO - Versión DOM ===

// --- Seleccionar elementos del HTML ---
const inputIntento = document.getElementById('inputIntento');
const btnAdivinar = document.getElementById('btnAdivinar');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('contador');
const historial = document.getElementById('historial');
const btnReiniciar = document.getElementById('btnReiniciar');
const tarjeta = document.getElementById('game-card');

console.log('Elementos conectados:', inputIntento, btnAdivinar, mensaje);

// --- Tu primera función ---
function mostrarMensaje(texto, color) {
  mensaje.textContent = texto;
  mensaje.style.color = color;
}

// Mensaje inicial
mostrarMensaje('¡Bienvenido al juego!', '#3399ff');

// --- Variables del juego ---
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;
let historialIntentos = [];

console.log('(DEBUG) Número secreto:', numeroSecreto);

// --- Función de pista ---
function obtenerPista(intento, secreto) {
  let diferencia = Math.abs(intento - secreto);

  if (diferencia <= 5) {
    return '🔥 ¡Muy cerca!';
  } else if (diferencia <= 15) {
    return '♨️ Caliente';
  } else if (diferencia <= 30) {
    return '🌤️ Tibio';
  } else {
    return '❄️ Frío';
  }
}

// --- Función principal ---
function verificarIntento() {
  let valor = Number(inputIntento.value);

  // Validar entrada
  if (isNaN(valor) || valor < 1 || valor > 100) {
    mostrarMensaje('⚠️ Ingresa un número del 1 al 100', 'orange');
    return;
  }

  // Incrementar contador
  intentos++;
  contador.textContent = 'Intentos: ' + intentos;

  // Guardar historial
  historialIntentos.push(valor);
  historial.textContent = 'Historial: ' + historialIntentos.join(', ');

  // Comparar número
  if (valor === numeroSecreto) {
    mostrarMensaje('🎉 ¡Correcto! Era el ' + numeroSecreto, '#00aaff');

    btnAdivinar.disabled = true;
    btnReiniciar.style.display = 'inline-block';

    // Celebración visual azul
    tarjeta.style.borderColor = '#00aaff';
    tarjeta.style.boxShadow = '0 0 40px rgba(0, 170, 255, 0.4)';

  } else if (valor > numeroSecreto) {
    let pista = obtenerPista(valor, numeroSecreto);
    mostrarMensaje('📈 Muy alto. ' + pista, '#3399ff');

  } else {
    let pista = obtenerPista(valor, numeroSecreto);
    mostrarMensaje('📉 Muy bajo. ' + pista, '#66ccff');
  }

  // Limpiar input
  inputIntento.value = '';
  inputIntento.focus();
}

// --- Reiniciar juego ---
function reiniciarJuego() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  intentos = 0;
  historialIntentos = [];

  contador.textContent = 'Intentos: 0';
  historial.textContent = 'Historial: ';

  mostrarMensaje('🎯 ¡Nuevo juego! Adivina el número...', '#3399ff');

  btnAdivinar.disabled = false;
  btnReiniciar.style.display = 'none';

  inputIntento.value = '';
  inputIntento.focus();

  // Resetear estilos
  tarjeta.style.borderColor = 'rgba(0, 102, 255, 0.5)';
  tarjeta.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.8)';

  console.log('(DEBUG) Nuevo número secreto:', numeroSecreto);
}

// --- Eventos ---
btnAdivinar.addEventListener('click', verificarIntento);

inputIntento.addEventListener('keypress', function(evento) {
  if (evento.key === 'Enter') {
    verificarIntento();
  }
});

btnReiniciar.addEventListener('click', reiniciarJuego);