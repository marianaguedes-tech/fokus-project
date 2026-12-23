// IMPORTA O REST DO TIMER
import { resetTimer } from "./timer";

const buttonOption = document.querySelectorAll(".timer-list-type");
const page = document.querySelector(".page");
const modeImage = document.querySelector(".banner-img");
const modeTitle = document.querySelector(".banner h1");

const modeLabels = {
  1: "Ilustração do modo de foco",
  2: "Ilustração do descanso curto",
  3: "Ilustração do descanso longo",
};

const modeMessages = {
  1: {
    prefix: "Otimize sua produtividade,",
    main: "mergulhe no que importa.",
  },
  2: {
    prefix: "Que tal dar uma respirada?",
    main: "Faça uma pausa curta!",
  },
  3: {
    prefix: "Hora de voltar à superfície.",
    main: "Faça uma pausa longa!",
  },
};

let mode = 1;

// ATIVA OS BOTÕES DE OPÇÃO DO TIMER
buttonOption.forEach((tab) => {
  tab.addEventListener("click", (event) => {
    const clickTab = event.currentTarget;

    console.log("Elemento clicado", clickTab);

    // SELECIONA A OPÇÃO DO TIMER
    mode = clickTab.dataset.mode || "1";

    // MUDA O TEMPLATE DA PÁGINA
    page.dataset.mode = mode;
    console.log("novo modo", mode);

    // ATUALIZA ESTADO E ARIA DOS BOTÕES
    buttonOption.forEach((list) => {
      list.disabled = false;
      list.classList.remove("timer-list-type--ativo");
      list.setAttribute("aria-selected", "false");
    });

    clickTab.disabled = true;
    clickTab.classList.add("timer-list-type--ativo");
    clickTab.setAttribute("aria-selected", "true");

    // ATUALIZA IMAGEM (ARIA) E MENSAGEM DO MODO
    const imageLabel = modeLabels[mode];
    const message = modeMessages[mode];

    if (modeImage && imageLabel) {
      modeImage.setAttribute("aria-label", imageLabel);
    }

    if (modeTitle && message) {
      modeTitle.innerHTML = `<span>${message.prefix}</span> ${message.main}`;
    }

    resetTimer(mode);
  });
});
