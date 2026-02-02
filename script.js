// ==================
// CONFIGURACIÓN
// ==================
const API_URL = "https://script.google.com/macros/s/AKfycbzgFoBZKv88QFA2DLlvc42VP5T108CHggIKbm7X7TUI3GjyxzrjbfRaCs8KZpLqNrn_Ug/exec";
const FORM_URL = "https://forms.office.com/r/HV6KZtGWDd?origin=lprLink";

// ==================
// AUDIO
// ==================
let sonidoIniciado = false;

function iniciarExperiencia() {
  if (!sonidoIniciado) {
    const audio = document.getElementById("ambientSound");
    audio.volume = 1.0;
    audio.play().catch(e => console.log("Audio bloqueado"));
    sonidoIniciado = true;
  }

  cambiarPantalla("intro", "story");
}

// ==================
// FLUJO DE PANTALLAS
// ==================
function mostrarDecision() {
  cambiarPantalla("story", "decision");
  cargarContador();
}

function cambiarPantalla(actual, siguiente) {
  document.getElementById(actual).classList.remove("active");
  document.getElementById(siguiente).classList.add("active");
}

// ==================
// DECISIONES
// ==================
function futuroBueno() {
  document.body.style.background = "radial-gradient(circle, #00ff88, #003322)";
  incrementarContador();

  setTimeout(() => {
    window.location.href = FORM_URL;
  }, 900);
}

function futuroMalo() {
  document.body.style.background = "radial-gradient(circle, #660000, #000)";
  alert("Este futuro aún puede cambiar… pero el tiempo se acaba.");
}

// ==================
// CONTADOR
// ==================
function cargarContador() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      document.getElementById("contador").innerText =
        `👥 Personas cambiando el futuro: ${data.contador}`;
    })
    .catch(() => {
      document.getElementById("contador").innerText =
        "👥 Personas cambiando el futuro: --";
    });
}

function incrementarContador() {
  fetch(API_URL + "?add=1");
}
