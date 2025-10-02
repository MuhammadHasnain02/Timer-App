// Elements
let timerDisplay = document.getElementById("timerDisplay")
let mainDiv = document.getElementById("mainDiv")
let topMainTxt = document.getElementById("topMainTxt")

let halfAdd = document.getElementById("halfAdd")
let oneAdd = document.getElementById("oneAdd")
let fiveAdd = document.getElementById("fiveAdd")

let startBtn = document.getElementById("startBtn")
let pauseBtn = document.getElementById("pauseBtn")
let resetBtn = document.getElementById("resetBtn")

// -----<<< Timer >>>-----

let timer;
let remainingTime = 60;
let running = false;

function updateDisplay() {
    let minutes = Math.floor(remainingTime / 60);
    let seconds = remainingTime % 60;

    timerDisplay.textContent = `${(minutes < 10 ? "0" : "")}${minutes}:${(seconds < 10 ? "0" : "")}${seconds}`
}

function startTimer() {

    if (!running && remainingTime > 0) {
        running = true;
        timer = setInterval(() => {
        remainingTime--;
        updateDisplay();
        if (remainingTime <= 0) {
            clearInterval(timer);
            running = false;
            alert("⏰ Time’s up!");
        }
        }, 1000);
    }

}
function pauseTimer() {
    clearInterval(timer)
    running = false;
}
function resetTimer() {
    clearInterval(timer)
    remainingTime = 60
    running = false
    updateDisplay()
}

halfAdd.addEventListener("click" , () => {
    remainingTime += 30;
    updateDisplay()
})
oneAdd.addEventListener("click" , () => {
    remainingTime += 60;
    updateDisplay()
})
fiveAdd.addEventListener("click" , () => {
    remainingTime += 300;
    updateDisplay()
})

startBtn.addEventListener("click" , startTimer)
pauseBtn.addEventListener("click" , pauseTimer)
resetBtn.addEventListener("click" , resetTimer)