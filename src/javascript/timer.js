// MINUTOS DO TIMER
const FOCUS_TIMER = 25 * 60;
const SHORT_REST_TIMER = 5 * 60;
const LONG_REST_TIMER = 15 * 60;

// MODOS
const context = {
  1: FOCUS_TIMER,
  2: SHORT_REST_TIMER,
  3: LONG_REST_TIMER,
};

// APLICANDO FUNCAO AS CLASS DO HTML
const timerDisplay = document.querySelector(".cronometro");
const button = document.querySelector(".start-button");
const iconButton = document.querySelector(".button-icon");
const buttonText = document.querySelector(".button-text");

// MUSICA QUANDO TERMINA O CRONOMETRO
const music = new Audio("public/sounds/Press play.mp3");

let isRunning = false;

// MODO ATIVO
let currentMode = "1";

let seconds = FOCUS_TIMER;
let intervalId = null;

// FUNCAO DO BOTAO COMECAR E PAUSAR
function startTimer() {
  iconButton.src = "/icons/pause.png";
  buttonText.textContent = "Pausar";
  button.setAttribute("aria-label", "Pausar cronômetro");
  button.blur();

  //CRONOMETRO
  intervalId = setInterval(() => {
    seconds--;
    timerDisplay.textContent = formatTimer(seconds);

    if (seconds < 0) {
      pauseTimer();
      resetTimer(currentMode);
      music.play();
    }
  }, 1000);
}

function pauseTimer() {
  iconButton.src = "/icons/play_arrow.png";
  buttonText.textContent = "Começar";
  button.setAttribute("aria-label", "Começar cronômetro");
  clearInterval(intervalId);
}

// ALTERA OS MINUTOS DE ACORDO COM OS MODOS
function formatTimer(seconds) {
  const date = new Date(seconds * 1000);

  return date.toLocaleTimeString("pt-BR", {
    minute: "2-digit",
    second: "2-digit",
    timeZone: "UTC",
  });
}

export function resetTimer(mode) {
  currentMode = mode;
  if (intervalId) {
    pauseTimer();
  }

  seconds = context[mode];
  timerDisplay.textContent = formatTimer(seconds);
}

//   ALTERA O STATUS DO BOTAO QUANDO CLICADO
button.addEventListener("click", () => {
  if (!isRunning) {
    startTimer();
    isRunning = true;
  } else {
    pauseTimer();
    isRunning = false;
  }
});

resetTimer(1);
