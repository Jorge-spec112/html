const messages = [
    "Te amo muchisimo ❤️",
    "Gracias por estar en mi vida 💖",
    "Mi corazon es tuyo 💕",
    "Eres mi todo 😘",
    "Mi persona favorita 💘",
    "Amo muchisimo tu sonrisa 💕 ",
    "Juntos por siempre 😍",
    "Siempre pienso en ti 😘",
    
];

function createBubble() {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");

    // Mensaje aleatorio
    bubble.textContent = messages[Math.floor(Math.random() * messages.length)];

    // Posición y tamaño aleatorios
    bubble.style.left = Math.random() * 100 + "%";
    bubble.style.fontSize = (Math.random() * 20 + 14) + "px";

    document.getElementById("bubbles-text").appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, 6000);
}

setInterval(createBubble, 300);
