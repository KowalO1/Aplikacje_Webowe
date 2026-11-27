let seconds = 0;
let timer = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

function updateDisplay() {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  if (mins > 0) {
    display.textContent = `${mins}min ${secs}s`;
  } else {
    display.textContent = `${secs}s`;
  }
}

startBtn.addEventListener("click", () => {
  if (timer !== null) return;

  timer = setInterval(() => {
    seconds++;
    updateDisplay();
  }, 1000);
});

stopBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  seconds = 0;
  updateDisplay();
});
