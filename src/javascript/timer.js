// MINUTOS FIXOS DO TIMER
const FOCUS_TIMER = 25 * 60;
const SHORT_REST_TIMER = 5 * 60;
const LONG_REST_TIMER = 15 * 60;

// MODOS FIXOS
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
const music = new Audio("/sounds/Press play.mp3");

// CONTROLE DO ESTADO DO TIMER
let isRunning = false;
let currentMode = "1";
let seconds = FOCUS_TIMER;
let endTimeMs = null;
let intervalId = null;

// ALTERA OS MINUTOS DE ACORDO COM OS MODOS
function formatTimer(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const date = new Date(safeSeconds * 1000);

  return date.toLocaleTimeString("pt-BR", {
    minute: "2-digit",
    second: "2-digit",
    timeZone: "UTC",
  });
}

// ATUALIZA O VISOR DO CRONOMETRO
function updateDisplay() {
  if (timerDisplay !== null) {
    timerDisplay.textContent = formatTimer(seconds);
  }
}

// CALCULA O TEMPO RESTANTE A PARTIR DO HORARIO FINAL
function getRemainingSeconds() {
  if (endTimeMs === null) {
    return seconds;
  }

  const remainingMs = endTimeMs - Date.now();

  if (remainingMs <= 0) {
    return 0;
  }

  return Math.ceil(remainingMs / 1000);
}

// EXECUTA QUANDO O CICLO CHEGA A ZERO
function finishTimer() {
  pauseTimer();
  resetTimer(currentMode);
  music.play();
}

// ATUALIZA O TIMER A CADA VERIFICACAO
function tickTimer() {
  seconds = getRemainingSeconds();
  updateDisplay();

  if (seconds <= 0) {
    finishTimer();
  }
}

// FUNCAO DO BOTAO COMECAR
function startTimer() {
  if (seconds <= 0) {
    seconds = context[currentMode];
  }

  endTimeMs = Date.now() + seconds * 1000;
  isRunning = true;

  iconButton.src = "/icons/pause.png";
  buttonText.textContent = "Pausar";
  button.setAttribute("aria-label", "Pausar cronômetro");
  button.blur();

  if (intervalId !== null) {
    clearInterval(intervalId);
  }

  updateDisplay();
  intervalId = setInterval(tickTimer, 250);
}

// FUNCAO DO BOTAO PAUSAR
function pauseTimer() {
  if (isRunning === true) {
    seconds = getRemainingSeconds();
  }

  isRunning = false;
  endTimeMs = null;

  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
  }

  iconButton.src = "/icons/play_arrow.png";
  buttonText.textContent = "Começar";
  button.setAttribute("aria-label", "Começar cronômetro");
  updateDisplay();
}

// RESETA O TIMER PARA O MODO FIXO
export function resetTimer(mode) {
  currentMode = String(mode);
  pauseTimer();

  if (context[currentMode] !== undefined) {
    seconds = context[currentMode];
  } else {
    seconds = FOCUS_TIMER;
  }

  updateDisplay();
}

// RECALCULA ASSIM QUE O USUARIO VOLTA PARA A ABA
function handleVisibilityChange() {
  if (document.visibilityState !== "visible") {
    return;
  }

  if (isRunning === false) {
    return;
  }

  tickTimer();
}

document.addEventListener("visibilitychange", handleVisibilityChange);

// ALTERA O STATUS DO BOTAO QUANDO CLICADO
button.addEventListener("click", () => {
  if (isRunning === false) {
    startTimer();
  } else {
    pauseTimer();
  }
});

resetTimer("1");
