const diasEl = document.getElementById("dias");
const horasEl = document.getElementById("horas");
const minutosEl = document.getElementById("minutos");
const segundosEl = document.getElementById("segundos");
const estadoEl = document.getElementById("estado");

function pad(n) {
  return String(n).padStart(2, "0");
}

// Vacaciones: 1 de junio (si ya pasó este año, usa el siguiente)
function getFechaVacaciones() {
  const ahora = new Date();
  let year = ahora.getFullYear();

  let objetivo = new Date(year, 5, 1, 0, 0, 0); // mes 5 = junio
  if (objetivo <= ahora) {
    objetivo = new Date(year + 1, 5, 1, 0, 0, 0);
  }
  return objetivo;
}

const objetivo = getFechaVacaciones();

function actualizar() {
  const ahora = new Date();
  const diff = objetivo - ahora;

  if (diff <= 0) {
    diasEl.textContent = "00";
    horasEl.textContent = "00";
    minutosEl.textContent = "00";
    segundosEl.textContent = "00";
    estadoEl.textContent = "¡Ya han empezado las vacaciones! 🎉";
    return;
  }

  const totalSeg = Math.floor(diff / 1000);
  const dias = Math.floor(totalSeg / 86400);
  const horas = Math.floor((totalSeg % 86400) / 3600);
  const minutos = Math.floor((totalSeg % 3600) / 60);
  const segundos = totalSeg % 60;

  diasEl.textContent = pad(dias);
  horasEl.textContent = pad(horas);
  minutosEl.textContent = pad(minutos);
  segundosEl.textContent = pad(segundos);

  estadoEl.textContent = "Contando hasta el 1 de junio...";
}

actualizar();
setInterval(actualizar, 1000);