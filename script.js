// Motivational Quotes Function
function generateQuote() {
    const quotes = [
        "Focus on your goal, distractions will fade away.",
        "Your future deserves your attention.",
        "Small focus today leads to big success tomorrow.",
        "Discipline is choosing what you want most.",
        "Don't let distraction steal your potential."
    ];

    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}

// Focus Timer (Pomodoro)
let time = 1500; // 25 minutes
let timer;

function startTimer() {
    if (timer) return; // prevent multiple clicks

    timer = setInterval(() => {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        document.getElementById("time").innerText =
            minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

        time--;

        if (time < 0) {
            clearInterval(timer);
            timer = null;
            alert("Focus session completed! Take a short break.");
            time = 1500;
            document.getElementById("time").innerText = "25:00";
        }
    }, 1000);
}
