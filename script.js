function getRandomItemIndex(array) {
  return Math.floor(Math.random() * array.length);
}
const items = document.querySelectorAll(".item");
const zombieImg = document.createElement("img");
zombieImg.src = "images/kill me.png";
const missCounter = document.getElementById("miss-counter");
const soundBtn = document.getElementById("sound-btn");
const bu = document.getElementById("sound-bu");
const hitImg = document.createElement("img");
hitImg.src = "images/blood.png";
const hitCounter = document.getElementById("hit-counter");
const shot = document.getElementById("sound-shot");
const startBtn = document.getElementById("start-btn");
const gameContainer = document.querySelector(".container");
const startOverlay = document.getElementById("start-overlay");

let hit = false;
let start = false;
let randomIndex = getRandomItemIndex(items);
let interval;

function createDeathAnimation(x, y) {
  const deathText = document.createElement("div");
  deathText.className = "death-animation";
  deathText.textContent = "DEATH";
  deathText.style.left = x + "px";
  deathText.style.top = y + "px";

  deathText.style.transformOrigin = "center center";

  gameContainer.appendChild(deathText);

  setTimeout(() => {
    deathText.remove();
  }, 1800);
}

function hideStartScreen() {
  startOverlay.classList.add("hidden");
}
function showStartScreen() {
  startOverlay.classList.remove("hidden");
}
//перемещение зомби
function startGame() {
  interval = setInterval(function () {
    if (hit === true) {
      hit = false;
    } else {
      missCounter.innerHTML++;
    }
    hitImg.remove();
    randomIndex = getRandomItemIndex(items);
    items[randomIndex].append(zombieImg);
  }, 2000);
}
soundBtn.onclick = function (params) {
  if (bu.currentTime !== 0) {
    bu.pause();
    bu.currentTime = 0;
    soundBtn.innerHTML = "SOUND ON";
  } else {
    bu.play();
    soundBtn.innerHTML = "SOUND OFF";
  }
};

//включение/выключение игры
startBtn.onclick = function () {
  if (start === false) {
    start = true;
    hideStartScreen();
    items[randomIndex].append(zombieImg);
    zombieImg.onclick = function () {
      hit = true;
      hitCounter.innerHTML++;
      shot.currentTime = 0;
      shot.play();

      const rect = zombieImg.getBoundingClientRect();
      const containerRect = gameContainer.getBoundingClientRect();
      const x = rect.left + rect.width / 2 - containerRect.left;
      const y = rect.top + rect.height / 2 - containerRect.top;

      createDeathAnimation(x, y);

      zombieImg.remove();
      items[randomIndex].append(hitImg);
    };
    startGame();
    startBtn.innerHTML = "STOP";
  } else {
    start = false;
    showStartScreen();
    zombieImg.onclick = null;
    zombieImg.remove();
    hitImg.remove();
    missCounter.innerHTML = 0;
    hitCounter.innerHTML = 0;
    clearInterval(interval);
    startBtn.innerHTML = "START";
  }
};
