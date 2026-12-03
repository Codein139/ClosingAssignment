// =========================================
// 1. PAGE 1: PASSWORD GATE LOGIC
// =========================================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent page reload

    const passwordInput = document.getElementById("passwordInput");
    const errorMessage = document.getElementById("errorMessage");
    const gateCard = document.querySelector(".gate-card");

    const secretPasscode = "cosmos2026";

    if (passwordInput.value.trim() === secretPasscode) {
      errorMessage.style.color = "#4ade80";
      errorMessage.textContent = "Access Granted! Redirecting...";
      setTimeout(() => {
        window.location.href = "showcase.html";
      }, 600);
    } else {
      errorMessage.textContent = "Access Denied. Incorrect Passcode.";
      gateCard.classList.remove("shake");
      void gateCard.offsetWidth; // Trigger reflow to restart animation
      gateCard.classList.add("shake");
      passwordInput.value = "";
    }
  });
}

// =========================================
// 2. PAGE 2: ASTEROID DEFENSE MINI-GAME
// =========================================
const startGameBtn = document.getElementById("startGameBtn");
const gameBoard = document.getElementById("gameBoard");
const asteroidTarget = document.getElementById("asteroidTarget");
const scoreDisplay = document.getElementById("scoreDisplay");
const timeDisplay = document.getElementById("timeDisplay");
const gameStatus = document.getElementById("gameStatus");

if (startGameBtn) {
  let score = 0;
  let timeLeft = 15;
  let gameInterval = null;
  let isPlaying = false;

  function moveAsteroid() {
    const maxX = gameBoard.clientWidth - 60;
    const maxY = gameBoard.clientHeight - 60;
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    asteroidTarget.style.left = `${randomX}px`;
    asteroidTarget.style.top = `${randomY}px`;
  }

  asteroidTarget.addEventListener("click", function () {
    if (!isPlaying) return;
    score++;
    scoreDisplay.textContent = score;
    moveAsteroid();
  });

  startGameBtn.addEventListener("click", function () {
    if (isPlaying) return;

    isPlaying = true;
    score = 0;
    timeLeft = 15;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    gameStatus.classList.add("hidden");
    asteroidTarget.classList.remove("hidden");
    startGameBtn.disabled = true;

    moveAsteroid();

    gameInterval = setInterval(() => {
      timeLeft--;
      timeDisplay.textContent = timeLeft;

      if (timeLeft <= 0) {
        clearInterval(gameInterval);
        isPlaying = false;
        asteroidTarget.classList.add("hidden");
        gameStatus.classList.remove("hidden");
        startGameBtn.disabled = false;

        if (score >= 10) {
          gameStatus.textContent = `🎉 Sector Secured! Final Score: ${score}`;
        } else {
          gameStatus.textContent = `💥 Time's Up! Final Score: ${score}. Try again!`;
        }
      }
    }, 1000);
  });
}
