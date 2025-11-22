// function home () {
//     alert("Hello Orozbek")
// }


// let text = setInterval(home, 2000)

// setTimeout(() => {
//     clearInterval(text)
// }, 10000)


const startBtn = document.getElementById("Start")
const timer = document.querySelector("#Timer")


let seconds = 0;
let minute = 0;
let hours = 0;
let intervalId;

function updateTimer() {
    seconds++;
    if(seconds == 60) {
        minute++;
        seconds = 0
    }else if(minute == 60) {
        hours++;
        minute = 0;
        seconds = 0;
    }

    timer.innerHTML = `${hours}:${minute}:${seconds}`
    const s = String(seconds).padStart(2,"0");
      const m = String(minute).padStart(2, "0");
      const h = String(hours).padStart(2, "0");

      timer.innerHTML = `${h}:${m}:${s}`;
    }




function startTimer() {
    intervalId = setInterval(updateTimer, 150)
    startBtn.disabled = true
}

startBtn.addEventListener("click", startTimer)

// 2

 const stopBtn = document.getElementById("stop");
 const reset = document.getElementById("reset")

function stopTimer() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null; 
        startBtn.disabled = false;
      }
      
    }

function resetTimer() {
      stopTimer();
      seconds = 0;
      minute = 0;
      hours = 0;
      timer.innerHTML = "00:00:00";
        stopBtn.disabled = false;
        
    }

    stopBtn.addEventListener("click", stopTimer);
    reset.addEventListener("click", resetTimer);
