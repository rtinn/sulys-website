
/*
  SULYS - COUNTDOWN
  Date limite : 17 décembre 2026 à 12h00
  Fuseau horaire : Madagascar (UTC+3)
*/

// Date de fin en heure de Madagascar
const deadline = new Date("2026-12-17T12:00:00+03:00").getTime();

// Récupération des éléments HTML
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownElement = document.querySelector(".countdown-section");
const finalMessage = document.getElementById("final-message");

// Fonction de mise à jour
function updateCountdown() {

    const now = Date.now();

    const distance = deadline - now;

    // Si le délai est terminé
    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownElement.hidden = true;
        finalMessage.hidden = false;

        clearInterval(timer);

        return;
    }

    // Calcul du temps restant
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    // Affichage avec deux chiffres
    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

// Première exécution immédiate
updateCountdown();

// Actualisation chaque seconde
const timer = setInterval(updateCountdown, 1000);
