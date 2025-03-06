const state = {
  view: {
    squares: document.querySelectorAll(".square"),
    enemy: document.querySelector(".enemy"),
    timeLeft: document.querySelector("#time-left"),
    score: document.querySelector("#score"),
    lives: document.querySelector("#lives"),
    startButton: document.querySelector("#start-button"),
    pauseButton: document.querySelector("#pause-button"),
    restartButton: document.querySelector("#restart-button"),
  },
  values: {
    gameVelocity: 1000,
    hitPosition: 0,
    result: 0,
    curretTime: 60,
    lives: 3,
    isPaused: false, // pause
    gameStarted: false, // inicio
  },
  actions: {
    timerId: null, // Timer do movimento do enemy
    countDownTimerId: null, // Timer da contagem regressiva
  },
};

function countDown() {
  if (state.values.isPaused) return; // Se o jogo estiver pausado, não faz nada

  state.values.curretTime--;
  state.view.timeLeft.textContent = state.values.curretTime;

  if (state.values.curretTime <= 0) {
    clearInterval(state.actions.countDownTimerId);
    clearInterval(state.actions.timerId);

    // Verifica se o jogador atingiu 40 pontos
    if (state.values.result >= 40) {
      playSound("winner"); // Toca a música de vitória
      alert("Parabéns! Você venceu com " + state.values.result + " pontos!");
    } else {
      playSound("gameover"); // Toca a música de Game Over
      alert("Game Over! O seu resultado foi: " + state.values.result);
    }

    // Reseta o jogo após o alerta
    resetGame();
  }
}

function playSound(audioName) {
  let audio = new Audio(`./src/audios/${audioName}.m4a`);
  audio.volume = 0.2;
  audio.play();
}

function randomSquare() {
  if (state.values.isPaused) return; // Se o jogo estiver pausado, não faz nada

  state.view.squares.forEach((square) => {
    square.classList.remove("enemy");
  });

  let randomNumber = Math.floor(Math.random() * 9);
  let randomSquare = state.view.squares[randomNumber];
  randomSquare.classList.add("enemy");
  state.values.hitPosition = randomSquare.id;
}

function addListenerHitBox() {
  state.view.squares.forEach((square) => {
    square.addEventListener("mousedown", () => {
      if (state.values.isPaused) return; // Se o jogo estiver pausado, não faz nada

      if (square.id === state.values.hitPosition) {
        state.values.result++;
        state.view.score.textContent = state.values.result;
        state.values.hitPosition = null;
        playSound("hit");
      } else {
        // Diminui a vida se clicar em um square sem o enemy
        state.values.lives--;
        state.view.lives.textContent = `x${state.values.lives}`; // Atualiza o contador de vidas com "x"

        // Toca o som de erro (wrong)
        playSound("wrong");

        if (state.values.lives <= 0) {
          clearInterval(state.actions.countDownTimerId);
          clearInterval(state.actions.timerId);
          playSound("gameover"); // Som de Game Over
          alert(
            "Game Over! Você perdeu todas as vidas. Seu resultado foi: " +
              state.values.result
          );

          // Reseta o jogo após o alerta
          resetGame();
        }
      }
    });
  });
}

function startGame() {
  if (state.values.gameStarted) return; // Se o jogo já estiver iniciado, não faz nada

  state.values.gameStarted = true;
  state.values.isPaused = false;

  // Reinicia os valores
  state.values.result = 0;
  state.values.curretTime = 60;
  state.values.lives = 3;
  state.view.score.textContent = state.values.result;
  state.view.timeLeft.textContent = state.values.curretTime;
  state.view.lives.textContent = `x${state.values.lives}`; // Inicia o contador de vidas com "x3"

  // Inicia os timers
  state.actions.timerId = setInterval(randomSquare, 1000);
  state.actions.countDownTimerId = setInterval(countDown, 1000);

  // Toca a música de início
  playSound("gamestart");
}

function pauseGame() {
  state.values.isPaused = true;
  clearInterval(state.actions.timerId);
  clearInterval(state.actions.countDownTimerId);
}

function resetGame() {
  state.values.gameStarted = false;
  state.values.isPaused = false;

  // Reinicia os valores
  state.values.result = 0;
  state.values.curretTime = 60;
  state.values.lives = 3;
  state.view.score.textContent = state.values.result;
  state.view.timeLeft.textContent = state.values.curretTime;
  state.view.lives.textContent = `x${state.values.lives}`; // Reinicia o contador de vidas com "x3"

  // Limpa os timers
  clearInterval(state.actions.timerId);
  clearInterval(state.actions.countDownTimerId);
}

function initialize() {
  addListenerHitBox();

  // Adiciona eventos aos botões
  state.view.startButton.addEventListener("click", () => {
    startGame(); // Inicia o jogo
  });

  state.view.pauseButton.addEventListener("click", () => {
    pauseGame(); // Pausa o jogo
  });

  state.view.restartButton.addEventListener("click", () => {
    resetGame(); // Reinicia o jogo
  });
}

initialize();
