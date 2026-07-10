// ===================================================
// ¿Y mañana?
// Contador principal
// ===================================================

// Fecha de desbloqueo
const unlockDate = new Date("2026-07-14T00:00:00");

// Elementos HTML
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const countdown = document.getElementById("countdown");
const unlockText = document.getElementById("unlockText");


// Función que agrega un cero delante
function twoDigits(number){

    return String(number).padStart(2,"0");

}


// Función principal
function updateCountdown(){

    const now = new Date();

    const difference = unlockDate - now;


    // Si ya llegó el momento
    if(difference <= 0){

    countdown.style.display = "none";

    unlockText.classList.add("ready");

    unlockText.style.cursor = "pointer";

    unlockText.onclick = openQuestion;

    return;

    }


    const totalSeconds = Math.floor(difference / 1000);

    const d = Math.floor(totalSeconds / 86400);

    const h = Math.floor((totalSeconds % 86400) / 3600);

    const m = Math.floor((totalSeconds % 3600) / 60);

    const s = totalSeconds % 60;


    days.textContent = twoDigits(d);

    hours.textContent = twoDigits(h);

    minutes.textContent = twoDigits(m);

    seconds.textContent = twoDigits(s);

}


// Primera actualización
updateCountdown();

// Actualizar cada segundo
setInterval(updateCountdown,1000);
