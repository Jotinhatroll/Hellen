// Animação ao rolar
function reveal() {
    let cards = document.querySelectorAll(".reveal");
    for (let i = 0; i < cards.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = cards[i].getBoundingClientRect().top;

        if (elementTop < windowHeight - 50) {
            cards[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);

// Música
const music = document.getElementById("music");
const btn = document.getElementById("musicBtn");

btn.onclick = () => {
    if (music.paused) {
        music.play();
        btn.innerText = "⏸ Pausar música";
    } else {
        music.pause();
        btn.innerText = "🎶 Tocar música";
    }
};

// Inicia animação dos cards
reveal();
