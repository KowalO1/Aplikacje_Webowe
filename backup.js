// tlo gry i sama gra
const gameCanvas = document.getElementById("gameCanvas");
const context = gameCanvas.getContext("2d");
const backgroundImage = new Image();
backgroundImage.src = "./assets/assets/Flappy Bird/background-day.png";

// obiekt rury
const pipeImg = new Image();
pipeImg.src = "./assets/assets/Flappy Bird/pipe-green.png";

const pipes = [];
const pipeWidth = 52;
const pipeHeight = 320;
const pipeGap = 100;

// obiekt podloza
const groundImg = new Image();
groundImg.src = "./assets/assets/Flappy Bird/base.png";
const groundHeight = 112;
let groundX = 0;

// obiekt ptaka
const birdDownImg = new Image();
birdDownImg.src = "./assets/assets/Flappy Bird/yellowbird-upflap.png";
const birdMidImg = new Image();
birdMidImg.src = "./assets/assets/Flappy Bird/yellowbird-midflap.png";
const birdUpImg = new Image();
birdUpImg.src = "./assets/assets/Flappy Bird/yellowbird-downflap.png";

const birdFrames = [birdDownImg, birdMidImg, birdUpImg];

const bird = {
  x: 50,
  y: 200,
  width: 34,
  height: 24,
  velocity: 0,
  gravity: 0.25,
  jump: -4,
};

// stany gry

let currentBirdFrame = 0;
let FrameCounter = 0;
let score = 0;
let gameState = "start";
let pipeSpawnInterval = 100;
let framesSinceLastPipe = 0;

document.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    if (gameState === "start") {
      gameState = "playing";
      bird.velocity = bird.jump;
      swooshSound.play();
      wingSound.currentTime = 0;
      wingSound.play();
    } else if (gameState === "playing") {
      bird.velocity = bird.jump;
      wingSound.currentTime = 0;
      wingSound.play();
    }
  }
});

// numery
const digit0 = new Image();
digit0.src = "./assets/assets/UI/Numbers/0.png";
const digit1 = new Image();
digit1.src = "./assets/assets/UI/Numbers/1.png";
const digit2 = new Image();
digit2.src = "./assets/assets/UI/Numbers/2.png";
const digit3 = new Image();
digit3.src = "./assets/assets/UI/Numbers/3.png";
const digit4 = new Image();
digit4.src = "./assets/assets/UI/Numbers/4.png";
const digit5 = new Image();
digit5.src = "./assets/assets/UI/Numbers/5.png";
const digit6 = new Image();
digit6.src = "./assets/assets/UI/Numbers/6.png";
const digit7 = new Image();
digit7.src = "./assets/assets/UI/Numbers/7.png";
const digit8 = new Image();
digit8.src = "./assets/assets/UI/Numbers/8.png";
const digit9 = new Image();
digit9.src = "./assets/assets/UI/Numbers/9.png";

const digitImages = [
  digit0,
  digit1,
  digit2,
  digit3,
  digit4,
  digit5,
  digit6,
  digit7,
  digit8,
  digit9,
];

// grafiki ui
const startScreenImg = new Image();
startScreenImg.src = "./assets/assets/UI/message.png";

const gameOverImg = new Image();
gameOverImg.src = "./assets/assets/UI/gameover.png";

// dzwieki
const dieSound = new Audio("./assets/assets/Sound Efects/die.ogg");
const hitSound = new Audio("./assets/assets/Sound Efects/hit.ogg");
const pointSound = new Audio("./assets/assets/Sound Efects/point.ogg");
const swooshSound = new Audio("./assets/assets/Sound Efects/swoosh.ogg");
swooshSound.loop = true;
const wingSound = new Audio("./assets/assets/Sound Efects/wing.ogg");

// zapisanie wynikow
let topScores = JSON.parse(localStorage.getItem("flappyTopScores")) || [];

function saveScoreToTop5(newScore) {
  topScores.push(newScore);
  topScores.sort((a, b) => b - a); // sortowanie malejąco (zgodnie ze wstępem teoretycznym!)
  topScores = topScores.slice(0, 5); // zostawiamy 5 najlepszych
  localStorage.setItem("flappyTopScores", JSON.stringify(topScores));
}

// przycisk restart

const restartButton = {
  x: 64,
  y: 340,
  width: 160,
  height: 40,
};

gameCanvas.addEventListener("click", function (event) {
  if (gameState !== "gameover") return;

  // sprawdzamy klikniecie wzgledem canvas
  const rect = gameCanvas.getBoundingClientRect();
  const clickX = event.clientX - rect.left;
  const clickY = event.clientY - rect.top;

  // sprawdzam czy kliknieto w ten obszar
  if (
    clickX >= restartButton.x &&
    clickX <= restartButton.x + restartButton.width &&
    clickY >= restartButton.y &&
    clickY <= restartButton.y + restartButton.height
  ) {
    // reset gry
    pipes.length = 0;
    bird.y = 200;
    bird.velocity = 0;
    score = 0;
    FrameCounter = 0;
    pipeSpawnInterval = 100;
    framesSinceLastPipe = 100;
    gameState = "start";
  }
});

// gra

function gameLoop() {
  // tlo
  context.drawImage(backgroundImage, 0, 0, gameCanvas.width, gameCanvas.height);

  // zmniejsza odstep miedzy rurami o 1 co 60 klatek
  if (gameState === "playing" && FrameCounter > 0 && FrameCounter % 60 === 0) {
    pipeSpawnInterval = Math.max(40, pipeSpawnInterval - 1);
  }

  // rysuje nowe rury
  if (gameState === "playing") {
    framesSinceLastPipe++;
    if (framesSinceLastPipe >= pipeSpawnInterval) {
      const topHeight = Math.floor(Math.random() * 180) + 50;
      pipes.push({
        x: gameCanvas.width,
        topHeight: topHeight,
        passed: false,
      });
      framesSinceLastPipe = 0;
    }
  }

  // rysuje i przesuwa rury
  pipes.forEach((pipe) => {
    // odwrocona gorna rura
    const topPipeY = pipe.topHeight - pipeHeight;
    context.save();
    context.translate(pipe.x + pipeWidth / 2, topPipeY + pipeHeight / 2);
    context.scale(1, -1);
    context.drawImage(
      pipeImg,
      -pipeWidth / 2,
      -pipeHeight / 2,
      pipeWidth,
      pipeHeight,
    );
    context.restore();

    // dolna rura
    const bottomPipeY = pipe.topHeight + pipeGap;
    context.drawImage(pipeImg, pipe.x, bottomPipeY, pipeWidth, pipeHeight);

    // ruch rur
    if (gameState === "playing") {
      pipe.x -= 2;

      // punkty po minieciu rury
      if (pipe.x + pipeWidth < bird.x && !pipe.passed) {
        score++;
        pipe.passed = true;
        pointSound.play();
      }

      // hitbox
      const hitPipeX =
        bird.x + bird.width > pipe.x && bird.x < pipe.x + pipeWidth;
      const hitTopPipe = bird.y < pipe.topHeight;
      const hitBottomPipe = bird.y + bird.height > bottomPipeY;

      if (hitPipeX && (hitTopPipe || hitBottomPipe)) {
        gameState = "dying";
        hitSound.play();
      }
    }
  });

  // usuwam rury poza ekranem
  if (pipes.length > 0 && pipes[0].x + pipeWidth < 0) {
    pipes.shift();
  }

  // rysuje ziemie ktora sie przesuwa
  if (gameState === "start" || gameState === "playing") {
    groundX = (groundX - 2) % 48;
  }
  context.drawImage(
    groundImg,
    groundX,
    gameCanvas.height - groundHeight,
    gameCanvas.width + 48,
    groundHeight,
  );

  //rysuje odpowiednio przechylonego ptaka
  context.save();
  context.translate(bird.x + bird.width / 2, bird.y + bird.height / 2);

  const angle =
    gameState === "gameover"
      ? (75 * Math.PI) / 180
      : Math.min(Math.PI / 3, Math.max(-Math.PI / 6, bird.velocity * 0.15));
  context.rotate(angle);

  context.drawImage(
    birdFrames[currentBirdFrame],
    -bird.width / 2,
    -bird.height / 2,
    bird.width,
    bird.height,
  );

  context.restore();

  // animacja skrzydel

  if (
    (gameState === "start" || gameState === "playing") &&
    FrameCounter % 10 === 0
  ) {
    currentBirdFrame = (currentBirdFrame + 1) % birdFrames.length;
  }

  // lot i zderzenie z ziemia/zakaz wylecenia nad sufit

  if (gameState === "playing" || gameState === "dying") {
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    // sufit
    if (bird.y < 0) {
      bird.y = 0;
      bird.velocity = 0;
    }

    // wbicie w ziemie
    if (bird.y + bird.height >= gameCanvas.height - groundHeight) {
      bird.y = gameCanvas.height - groundHeight - bird.height + 8;
      bird.velocity = 0;
      if (gameState !== "gameover") {
        if (gameState === "playing") hitSound.play();
        dieSound.play();
        swooshSound.pause();
        swooshSound.currentTime = 0;
        saveScoreToTop5(score);
        gameState = "gameover";
      }
    }
  }

  // wynik w prawym gornym rogu
  const digitWidth = 24;
  const digitHeight = 36;
  const digits = score.toString();

  for (let i = 0; i < digits.length; i++) {
    const digit = parseInt(digits[i]);
    const x = gameCanvas.width - 15 - (digits.length - i) * digitWidth;
    context.drawImage(digitImages[digit], x, 20, digitWidth, digitHeight);
  }

  // ekran startowy
  if (gameState === "start") {
    context.drawImage(startScreenImg, 52, 90, 184, 267);
  }

  // ekran game over
  if (gameState === "gameover") {
    context.drawImage(gameOverImg, 48, 80, 192, 42);

    // wynik gry i najlepszy wynik
    context.fillStyle = "rgba(0, 0, 0, 0.46)";
    context.fillRect(44, 80 + 42 + 30, 200, 95);

    context.fillStyle = "white";
    context.font = "bold 20px Arial";
    context.textAlign = "center";

    context.fillText(`Score: ${score}`, gameCanvas.width / 2, 188);
    context.fillText(
      `Best score: ${topScores[0] || 0}`,
      gameCanvas.width / 2,
      212,
    );

    // przycisk zagraj ponownie
    context.fillStyle = "#e67e22";
    context.fillRect(
      restartButton.x,
      restartButton.y,
      restartButton.width,
      restartButton.height,
    );
    context.strokeStyle = "white";
    context.lineWidth = 2;
    context.strokeRect(
      restartButton.x,
      restartButton.y,
      restartButton.width,
      restartButton.height,
    );

    context.fillStyle = "white";
    context.font = "bold 15px Arial";
    context.fillText(
      "Zagraj ponownie",
      gameCanvas.width / 2,
      restartButton.y + 25,
    );
  }

  FrameCounter++;
  requestAnimationFrame(gameLoop);
}

gameLoop();
