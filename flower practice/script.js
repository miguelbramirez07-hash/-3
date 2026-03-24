// ⭐ CREAR ESTRELLAS
for (let i = 0; i < 80; i++) {
    const star = document.createElement("div");
    star.classList.add("star");

    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    star.style.animationDuration = (1 + Math.random() * 2) + "s";

    document.querySelector(".sky").appendChild(star);
}

for (let i = 0; i < 8; i++) {
    const meteor = document.createElement("div");
    meteor.classList.add("shooting-star");

    // Empiezan arriba (como meteoritos reales)
    meteor.style.top = Math.random() * 20 + "%";

    // Se distribuyen en todo el ancho
    meteor.style.left = Math.random() * 100 + "%";

    meteor.style.animationDelay = Math.random() * 5 + "s";
    meteor.style.animationDuration = (2 + Math.random() * 2) + "s";

    document.querySelector(".sky").appendChild(meteor);
}

setInterval(() => {
    const meteor = document.createElement("div");
    meteor.className = "shooting-star big";

    meteor.style.top = "10%";
    meteor.style.left = "20%";

    document.querySelector(".sky").appendChild(meteor);

    setTimeout(() => meteor.remove(), 3000);
}, 8000);