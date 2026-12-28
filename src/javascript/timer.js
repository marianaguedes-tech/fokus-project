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

// ELEMENTOS DO CRONÔMETRO E DA TAREFA EM ANDAMENTO
const timerDisplay = document.querySelector(".cronometro");
const button = document.querySelector(".start-button");
const iconButton = document.querySelector(".button-icon");
const buttonText = document.querySelector(".button-text");
const activeTaskHeading = document.querySelector(".tasks-progress h2");

// TÍTULO ORIGINAL DA ABA PARA RESTAURAR AO PAUSAR OU REINICIAR
const ORIGINAL_PAGE_TITLE = document.title;

// MUSICA QUANDO TERMINA O CRONOMETRO
const music = new Audio("public/sounds/Press play.mp3");

// ESTADO DO TIMER E DA TAREFA VINCULADA
let isRunning = false;
let currentMode = "1";
let seconds = FOCUS_TIMER;
let endTimeMs = null;
let intervalId = null;
let activeTaskTitle = "Nome da tarefa em andamento";
let hasRequestedNotificationPermission = false;

// VERIFICA SE O NAVEGADOR SUPORTA NOTIFICAÇÕES
function supportsNotifications() {
  if ("Notification" in window === false) {
    return false;
  }

  return true;
}

// PEDE PERMISSÃO APENAS QUANDO O USUÁRIO INICIA O TIMER
function requestNotificationPermissionOnStart() {
  if (supportsNotifications() === false) {
    return;
  }

  if (Notification.permission !== "default") {
    return;
  }

  if (hasRequestedNotificationPermission === true) {
    return;
  }

  hasRequestedNotificationPermission = true;

  Notification.requestPermission().catch((error) => {
    console.error(error);
  });
}

// ATUALIZA O TEXTO DE TAREFA EM ANDAMENTO NO HTML
function updateActiveTaskLabel() {
  if (activeTaskHeading === null) {
    return;
  }

  activeTaskHeading.textContent = activeTaskTitle;
}

// FORMATA SEGUNDOS EM MM:SS
function formatTimer(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const date = new Date(safeSeconds * 1000);

  return date.toLocaleTimeString("pt-BR", {
    minute: "2-digit",
    second: "2-digit",
    timeZone: "UTC",
  });
}

// RETORNA O RÓTULO CURTO DO MODO ATUAL PARA O TÍTULO DA ABA
function getModeLabel() {
  if (currentMode === "2") {
    return "Pausa curta";
  }

  if (currentMode === "3") {
    return "Pausa longa";
  }

  return "Foco";
}

// MONTA O TEXTO DO AVISO COM O MODO E A TAREFA ATIVA
function buildNotificationBody() {
  const modeLabel = getModeLabel();
  const hasTask =
    activeTaskTitle !== "" && activeTaskTitle !== "Nome da tarefa em andamento";

  if (hasTask === true) {
    return `${modeLabel} concluído — Tarefa: ${activeTaskTitle}`;
  }

  return `${modeLabel} concluído. Hora de trocar de ciclo!`;
}

// DISPARA A NOTIFICAÇÃO DO NAVEGADOR QUANDO O CICLO TERMINA
function showCompletionNotification() {
  if (supportsNotifications() === false) {
    return;
  }

  if (Notification.permission !== "granted") {
    return;
  }

  const notification = new Notification("Fokus", {
    body: buildNotificationBody(),
    icon: "/Favicon-2.png",
  });

  notification.onclick = () => {
    window.focus();
    notification.close();
  };
}

// ATUALIZA O TÍTULO DA ABA DURANTE A CONTAGEM OU REPOE O ORIGINAL
function updatePageTitle() {
  if (isRunning === false) {
    document.title = ORIGINAL_PAGE_TITLE;
    return;
  }

  const formattedTime = formatTimer(seconds);
  const modeLabel = getModeLabel();
  document.title = `${formattedTime} • ${modeLabel} — Fokus`;
}

// ATUALIZA O VISOR DO CRONOMETRO E O TÍTULO DA ABA
function updateDisplay() {
  if (timerDisplay !== null) {
    timerDisplay.textContent = formatTimer(seconds);
  }

  updatePageTitle();
}

// AVISA OUTROS MÓDULOS SOBRE O ESTADO ATUAL DO CICLO
function dispatchTimerState() {
  document.dispatchEvent(
    new CustomEvent("fokus:timer-state", {
      detail: {
        mode: currentMode,
        isRunning: isRunning,
        seconds: seconds,
        activeTaskTitle: activeTaskTitle,
      },
    }),
  );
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
  showCompletionNotification();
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

// INICIA O CRONOMETRO GUARDANDO O HORARIO FINAL
export function startTimer() {
  if (seconds <= 0) {
    seconds = context[currentMode];
  }

  endTimeMs = Date.now() + seconds * 1000;
  isRunning = true;
  requestNotificationPermissionOnStart();

  iconButton.src = "/icons/pause.png";
  buttonText.textContent = "Pausar";
  button.setAttribute("aria-label", "Pausar cronômetro");
  button.blur();

  if (intervalId !== null) {
    clearInterval(intervalId);
  }

  updateDisplay();
  dispatchTimerState();
  intervalId = setInterval(tickTimer, 250);
}

// PAUSA O CRONOMETRO E GUARDA O QUE FALTOU
export function pauseTimer() {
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
  dispatchTimerState();
}

// RESETA O TIMER PARA UM MODO FIXO
export function resetTimer(mode) {
  currentMode = String(mode);
  pauseTimer();

  if (context[currentMode] !== undefined) {
    seconds = context[currentMode];
  } else {
    seconds = FOCUS_TIMER;
  }

  updateDisplay();
  dispatchTimerState();
}

// REINICIA O CICLO ATUAL MANTENDO O MODO E A TAREFA SELECIONADA
export function restartTimer() {
  resetTimer(currentMode);
}

// RECALCULA ASSIM QUE O UTILIZADOR VOLTA PARA A ABA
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

// VERIFICA SE O FOCO ESTÁ EM UM CAMPO DE TEXTO
function isTypingInField() {
  if (document.activeElement === null) {
    return false;
  }

  const tagName = document.activeElement.tagName;

  if (tagName === "TEXTAREA") {
    return true;
  }

  if (tagName === "INPUT") {
    return true;
  }

  return false;
}

// ATALHOS DE TECLADO (ESPAÇO INICIA/PAUSA, R REINICIA)
function handleKeyDown(event) {
  if (isTypingInField() === true) {
    return;
  }

  if (event.code === "Space") {
    event.preventDefault();

    if (isRunning === false) {
      startTimer();
    } else {
      pauseTimer();
    }

    return;
  }

  if (event.key === "r" || event.key === "R") {
    restartTimer();
  }
}

document.addEventListener("keydown", handleKeyDown);

// RECEBE A TAREFA SELECIONADA PELA LISTA
document.addEventListener("fokus:task-selected", (event) => {
  const description = event.detail ? event.detail.description : "";

  if (description) {
    activeTaskTitle = description;
  } else {
    activeTaskTitle = "Nome da tarefa em andamento";
  }

  updateActiveTaskLabel();
});

// LIMPA A TAREFA EM ANDAMENTO QUANDO A LISTA É ESVAZIADA
document.addEventListener("fokus:tasks-cleared", () => {
  activeTaskTitle = "Nome da tarefa em andamento";
  updateActiveTaskLabel();
});

// ALTERNA ENTRE COMECAR E PAUSAR
button.addEventListener("click", () => {
  if (isRunning === false) {
    startTimer();
  } else {
    pauseTimer();
  }
});

// INICIALIZA NO MODO 1
resetTimer("1");
updateActiveTaskLabel();
