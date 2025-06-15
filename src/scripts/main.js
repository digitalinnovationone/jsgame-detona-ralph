const state = {
    view: {
        squares: document.querySelectorAll(".square"),
        timeLeft: document.querySelector("#time-left"),
        score: document.querySelector("#score"),
        startButton: document.querySelector("#btn-start"),
    },
    values: {
        gameVelocity: 1000,
        hitPosition: 0,
        result: 0,
        curretTime: 30,
        lives: 3,
    },
    actions: {
        timerId: null,
        countDownTimerId: null,
    }
};

function updateLives() {
    const livesDisplay = document.querySelector("#lives-count");
    livesDisplay.textContent = "x" + state.values.lives;
}

function endGame(message) {
    clearInterval(state.actions.countDownTimerId);
    clearInterval(state.actions.timerId);
    alert(message);
    showStartScreen();
}

function countDown() {
    state.values.curretTime--;
    state.view.timeLeft.textContent = state.values.curretTime;

    if (state.values.curretTime <= 0) {
        clearInterval(state.actions.countDownTimerId);
        clearInterval(state.actions.timerId);

        if (state.values.result >= 20) {  
            alert("Parabéns! Você venceu!");
            document.querySelector("#start-screen").style.display = "flex";
        } else {
            state.values.lives--;
            updateLives();

            if (state.values.lives > 0) {
                alert("Tente novamente! Você perdeu uma vida.");
                resetRound();
            } else {
                endGame("Game Over! O seu resultado foi: " + state.values.result);
            }
        }
    }
}

function playSound(audioName) {
    let audio = new Audio(`./src/audios/${audioName}.m4a`);
    audio.volume = 0.1;
    audio.play();
}

function randomSquare() {
    state.view.squares.forEach((square) => {
        square.classList.remove("enemy");
    });

    let randomNumber = Math.floor(Math.random() * 9);
    let randomSquare = state.view.squares[randomNumber];
    randomSquare.classList.add("enemy");

    state.values.hitPosition = randomSquare.id;
}

function moveEnemy() {
    state.actions.timerId = setInterval(randomSquare, state.values.gameVelocity);
}

function resetRound() {
    clearInterval(state.actions.timerId);
    clearInterval(state.actions.countDownTimerId);

    state.values.result = 0;
    state.view.score.textContent = 0;
    state.values.curretTime = 30;
    state.view.timeLeft.textContent = 30;
    state.values.hitPosition = null;

    moveEnemy();
    state.actions.countDownTimerId = setInterval(countDown, 1000);
}

function showStartScreen() {
    clearInterval(state.actions.timerId);
    clearInterval(state.actions.countDownTimerId);

    state.values.lives = 3;
    updateLives();

    document.querySelector("#start-screen").style.display = "flex";
}

function addListenerHitBox() {
    state.view.squares.forEach((square) => {
        square.addEventListener("mousedown", () => {
            if (square.id === state.values.hitPosition) {
                state.values.result++;
                state.view.score.textContent = state.values.result;
                state.values.hitPosition = null;
                playSound("hit");
            }
        });
    });
}

function initialize() {
    state.values.result = 0;
    state.view.score.textContent = 0;
    state.values.curretTime = 30;
    state.view.timeLeft.textContent = 30;

    updateLives();

    document.querySelector("#start-screen").style.display = "none";
    document.querySelector("#game-screen").style.display = "block";

    moveEnemy();
    state.actions.countDownTimerId = setInterval(countDown, 1000);
}

addListenerHitBox();

document.querySelector("#btn-start").addEventListener("click", () => {
    initialize();
});

