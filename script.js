
/* ==============================
   SULYS CHRISTMAS ANIMATION
================================ */

const snowContainer = document.getElementById("snow-container");

const snowflakeSymbols = ["❄", "❅", "❆", "✧"];

const totalSnowflakes = 65;

for (let i = 0; i < totalSnowflakes; i++) {

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");

    snowflake.textContent =
        snowflakeSymbols[
            Math.floor(Math.random() * snowflakeSymbols.length)
        ];

    // Position horizontale
    snowflake.style.left = Math.random() * 100 + "%";

    // Taille aléatoire
    snowflake.style.fontSize =
        (Math.random() * 14 + 8) + "px";

    // Durée de chute
    snowflake.style.animationDuration =
        (Math.random() * 12 + 8) + "s";

    // Départ aléatoire
    snowflake.style.animationDelay =
        (Math.random() * 15) + "s";

    // Transparence
    snowflake.style.opacity =
        Math.random() * 0.6 + 0.3;

    snowContainer.appendChild(snowflake);

}
