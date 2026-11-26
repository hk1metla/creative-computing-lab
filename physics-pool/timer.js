let startTime = null;
let timerInterval = null;

function updateTimer() {
  if (startTime === null) return;
  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  const seconds = String(elapsed % 60).padStart(2, "0");
  document.getElementById("timer").textContent = "Time: " + Math.floor(elapsed / 60) + ":" + seconds;
}

function startTimer() {
  if (timerInterval !== null) return;
  startTime = Date.now();
  updateTimer();
  timerInterval = setInterval(updateTimer, 250);
}

function stopTimer() {
  if (timerInterval === null) return;
  updateTimer();
  clearInterval(timerInterval);
  timerInterval = null;
  startTime = null;
}
