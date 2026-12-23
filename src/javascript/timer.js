// MINUTOS DO TIMER
const FOCUS_TIMER = 25;
const SHORT_REST_TIMER = 5;
const LONG_REST_TIMER = 15;

const context = {
  1: FOCUS_TIMER,
  2: SHORT_REST_TIMER,
  3: LONG_REST_TIMER,
};

const timerDisplay = document.querySelector(".cronometro");

const button = document.querySelector(".start-button");

const iconButton = document.querySelector(".button-icon");

const buttonText = document.querySelector(".button-text");

let isRunning = false;

function formatTimer(seconds) {
  const date = new Date(seconds * 1000);

  return date.toLocaleTimeString("pt-BR", {
    minute: "2-digit",
    second: "2-digit",
    timeZone: "UTC",
  });
}

export function resetTimer(mode) {
  const seconds = context[mode];
  timerDisplay.textContent = formatTimer(seconds);

  isRunning = false;
  iconButton.src = "/icons/play_arrow.png";
  buttonText.textContent = "Começar";
  button.setAttribute("aria-label", "Começar cronômetro");
}

button.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    iconButton.src = "/icons/pause.png";
    buttonText.textContent = "Pausar";
    button.setAttribute("aria-label", "Pausar cronômetro");
    button.blur();
  } else {
    isRunning = false;
    iconButton.src = "/icons/play_arrow.png";
    buttonText.textContent = "Começar";
    button.setAttribute("aria-label", "Começar cronômetro");
  }
});

resetTimer(1);
