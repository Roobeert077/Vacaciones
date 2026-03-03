const diasEl = document.getElementById("dias");
const horasEl = document.getElementById("horas");
const minutosEl = document.getElementById("minutos");
const segundosEl = document.getElementById("segundos");
const estadoEl = document.getElementById("estado");

function pad(n){
  return String(n).padStart(2, "0");
}

// Vacaciones: 27 de julio
function obtenerFechaVacaciones(){
  const ahora = new Date();
  let year = ahora.getFullYear();

  // Mes 6 = julio (los meses empiezan en 0)
  let fecha = new Date(year, 6, 27, 0, 0, 0);

  // Si ya pasó este año, usar el siguiente
  if (fecha <= ahora){
    fecha = new Date(year + 1, 6, 27, 0, 0, 0);
  }

  return fecha;
}

const objetivo = obtenerFechaVacaciones();

function actualizarContador(){
  const ahora = new Date();
  const diferencia = objetivo - ahora;

  if (diferencia <= 0){
    diasEl.textContent = "00";
    horasEl.textContent = "00";
    minutosEl.textContent = "00";
    segundosEl.textContent = "00";
    estadoEl.textContent = "¡Ya han empezado las vacaciones! 🎉";
    return;
  }

  const totalSegundos = Math.floor(diferencia / 1000);

  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;

  diasEl.textContent = pad(dias);
  horasEl.textContent = pad(horas);
  minutosEl.textContent = pad(minutos);
  segundosEl.textContent = pad(segundos);
}

actualizarContador();
setInterval(actualizarContador, 1000);