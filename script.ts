const quoteDisplay = document.getElementById("quote") as HTMLElement;
const input = document.getElementById("input") as HTMLTextAreaElement;
const startBtn = document.getElementById("start") as HTMLButtonElement;
const restartBtn = document.getElementById("restart") as HTMLButtonElement;

const timeDisplay = document.getElementById("time") as HTMLElement;
const wpmDisplay = document.getElementById("wpm") as HTMLElement;
const accuracyDisplay = document.getElementById("accuracy") as HTMLElement;

let timer: ReturnType<typeof setInterval>;
let timeLeft = 60;
let started = false;

const quotes: string[] = [
"The quick brown fox jumps over the lazy dog",
"TypeScript makes JavaScript development safer",
"Practice typing daily to improve your speed",
"Frontend development requires patience and creativity",
"Coding every day improves programming skills"
];

function getRandomQuote(): string{
return quotes[Math.floor(Math.random()*quotes.length)];
}

function renderQuote(){
const quote = getRandomQuote();
quoteDisplay.innerHTML = "";

quote.split("").forEach(char=>{
const span = document.createElement("span");
span.innerText = char;
quoteDisplay.appendChild(span);
});
}

startBtn.addEventListener("click",()=>{

if(started) return;

started = true;
input.disabled = false;
input.value="";
input.focus();

timeLeft = 60;
timeDisplay.textContent = timeLeft.toString();

renderQuote();

timer = setInterval(()=>{
timeLeft--;
timeDisplay.textContent = timeLeft.toString();

updateStats();

if(timeLeft<=0){
clearInterval(timer);
input.disabled=true;
started=false;
}

},1000);

});

restartBtn.addEventListener("click",()=>{
clearInterval(timer);
started=false;
timeLeft=60;
timeDisplay.textContent="60";
wpmDisplay.textContent="0";
accuracyDisplay.textContent="100%";
input.value="";
input.disabled=true;
renderQuote();
});

input.addEventListener("input",()=>{

const quoteSpans = quoteDisplay.querySelectorAll("span");
const typed = input.value.split("");

let correctChars = 0;

quoteSpans.forEach((span,index)=>{

const char = typed[index];

if(char == null){
span.classList.remove("correct");
span.classList.remove("wrong");
}

else if(char === span.innerText){
span.classList.add("correct");
span.classList.remove("wrong");
correctChars++;
}

else{
span.classList.add("wrong");
span.classList.remove("correct");
}

});

updateStats();

});

function updateStats(){

const words = input.value.trim().split(/\s+/).length;
const minutes = (60 - timeLeft)/60;

if(minutes>0){
const wpm = Math.round(words/minutes);
wpmDisplay.textContent = wpm.toString();
}

const quoteSpans = quoteDisplay.querySelectorAll("span");
const typed = input.value.split("");

let correct=0;

quoteSpans.forEach((span,index)=>{
if(typed[index] === span.textContent){
correct++;
}
});

const accuracy = Math.round((correct / quoteSpans.length) * 100);

accuracyDisplay.textContent = accuracy + "%";
}

renderQuote();