var quoteDisplay = document.getElementById("quote");
var input = document.getElementById("input");
var startBtn = document.getElementById("start");
var restartBtn = document.getElementById("restart");
var timeDisplay = document.getElementById("time");
var wpmDisplay = document.getElementById("wpm");
var accuracyDisplay = document.getElementById("accuracy");
var timer;
var timeLeft = 60;
var started = false;
var quotes = [
    "The quick brown fox jumps over the lazy dog",
    "TypeScript makes JavaScript development safer",
    "Practice typing daily to improve your speed",
    "Frontend development requires patience and creativity",
    "Coding every day improves programming skills"
];
function getRandomQuote() {
    return quotes[Math.floor(Math.random() * quotes.length)];
}
function renderQuote() {
    var quote = getRandomQuote();
    quoteDisplay.innerHTML = "";
    quote.split("").forEach(function (char) {
        var span = document.createElement("span");
        span.innerText = char;
        quoteDisplay.appendChild(span);
    });
}
startBtn.addEventListener("click", function () {
    if (started)
        return;
    started = true;
    input.disabled = false;
    input.value = "";
    input.focus();
    timeLeft = 60;
    timeDisplay.textContent = timeLeft.toString();
    renderQuote();
    timer = setInterval(function () {
        timeLeft--;
        timeDisplay.textContent = timeLeft.toString();
        updateStats();
        if (timeLeft <= 0) {
            clearInterval(timer);
            input.disabled = true;
            started = false;
        }
    }, 1000);
});
restartBtn.addEventListener("click", function () {
    clearInterval(timer);
    started = false;
    timeLeft = 60;
    timeDisplay.textContent = "60";
    wpmDisplay.textContent = "0";
    accuracyDisplay.textContent = "100%";
    input.value = "";
    input.disabled = true;
    renderQuote();
});
input.addEventListener("input", function () {
    var quoteSpans = quoteDisplay.querySelectorAll("span");
    var typed = input.value.split("");
    var correctChars = 0;
    quoteSpans.forEach(function (span, index) {
        var char = typed[index];
        if (char == null) {
            span.classList.remove("correct");
            span.classList.remove("wrong");
        }
        else if (char === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("wrong");
            correctChars++;
        }
        else {
            span.classList.add("wrong");
            span.classList.remove("correct");
        }
    });
    updateStats();
});
function updateStats() {
    var words = input.value.trim().split(/\s+/).length;
    var minutes = (60 - timeLeft) / 60;
    if (minutes > 0) {
        var wpm = Math.round(words / minutes);
        wpmDisplay.textContent = wpm.toString();
    }
    var quoteSpans = quoteDisplay.querySelectorAll("span");
    var typed = input.value.split("");
    var correct = 0;
    quoteSpans.forEach(function (span, index) {
        if (typed[index] === span.textContent) {
            correct++;
        }
    });
    var accuracy = Math.round((correct / quoteSpans.length) * 100);
    accuracyDisplay.textContent = accuracy + "%";
}
renderQuote();
