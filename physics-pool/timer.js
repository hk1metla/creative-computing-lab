let startTime = null;
let elapsedTime = 0;
let timerInterval = null;

// Start Timer
function startTimer() {
  if (!startTime) {
    startTime = Date.now() - elapsedTime; // Adjust for paused time
  }
  timerInterval = setInterval(updateTimer, 1000); // Update every second
}

// Stop Timer
function stopTimer() {
  clearInterval(timerInterval); // Stop updating the timer
  elapsedTime = Date.now() - startTime; // Calculate total elapsed time
  const totalSeconds = Math.floor(elapsedTime / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  // Show popup with total time
  alert(`You played for ${minutes} minutes and ${seconds} seconds.`);

  // Reset the timer for the next game
  startTime = null;
  elapsedTime = 0;
  document.getElementById("timer").textContent = "Time: 0:00";
}

// Update Timer Display
function updateTimer() {
  elapsedTime = Date.now() - startTime;
  const totalSeconds = Math.floor(elapsedTime / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  document.getElementById("timer").textContent = `Time: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

// Function to start the game
function startGame() {
  startTimer(); // Start the timer
  console.log("Game started!");
}

// Function to end the game
function endGame() {
  stopTimer(); // Stop the timer
  console.log("Game ended!");
}

// Example Integration with Gameplay Logic
cue.setPlacementState = function () {
  // This function is called when the cue ball is placed
  // Other placement logic can go here
  startGame(); // Start the timer when the game begins
};

ballManager.update = function () {
  // Check if all balls are pocketed
  for (let i = 0; i < BallManager.redBalls.length; i++) {
    const e = BallManager.redBalls[i];
    if (e.inWorld) {
      return; // If a red ball is still in play, the game continues
    }
  }
  for (let i = 0; i < BallManager.ColouredBalls.length; i++) {
    const e = BallManager.ColouredBalls[i];
    if (e.inWorld) {
      return; // If a colored ball is still in play, the game continues
    }
  }

  // If no balls are left in play, end the game
  endGame();
  alert("Congratulations! All balls are pocketed.");
};

// Example Key Bindings for Testing (Optional)
document.addEventListener("keydown", (event) => {
  if (event.key === "s") {
    startGame(); // Start game on "S" key
  } else if (event.key === "e") {
    endGame(); // End game on "E" key
  }
});
