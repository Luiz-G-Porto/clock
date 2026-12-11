// clock with time zone 
const clock = document.getElementById("clock");
const timezone = document.getElementById("timezone");

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString("en-GB", {
    timeZone: timezone.value
  });
}

timezone.addEventListener("change", updateClock);
updateClock();
setInterval(updateClock, 1000);

// Light/dark theme 
document.getElementById("theme").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// Stopwatch 
const display = document.getElementById("stopwatch");
const startButton = document.getElementById("start");
let startTime = 0;        // moment the count started
let elapsed = 0;     // time saved before pauses, in milliseconds
let intervalId = null;  // null = stopped

function showTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor(ms / 1000) % 60;
  const tenths = Math.floor(ms / 100) % 10;
  display.textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0") + "." + tenths;
}

startButton.addEventListener("click", () => {
  if (intervalId === null) {
    startTime = Date.now();
    intervalId = setInterval(() => showTime(elapsed + Date.now() - startTime), 100);
    startButton.textContent = "Pause";
  } else {
    clearInterval(intervalId);
    intervalId = null;
    elapsed += Date.now() - startTime;
    showTime(elapsed);
    startButton.textContent = "Resume";
  }
});

document.getElementById("reset").addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  elapsed = 0;
  showTime(0);
  startButton.textContent = "Start";
});
