const buttonOption = document.querySelectorAll(".timer-list-type");

const page = document.querySelector(".page");

const modeImage = document.querySelector(".banner-img");

const modeLabels = {
  1: "Ilustração do modo de foco",
  2: "Ilustração do descanso curto",
  3: "Ilustração do descanso longo",
};

let mode = 1;

// ATIVA OS BOTOES DE OPÇAO DO TIMER
buttonOption.forEach((tab) => {
  tab.addEventListener("click", (event) => {
    const clickTab = event.currentTarget;

    console.log("Elemento clicado", clickTab);

    // SELECIONA A OPCAO DO TIMER
    mode = clickTab.dataset.mode || '1';

    // MUDA O TEMPLATE DA PAGINA
    page.dataset.mode = mode;
    console.log("novo modo", mode);

    // DESABILITA OS BOTÕES DA OPCAO DO TIMER
    buttonOption.forEach((list) => {
      list.disable = false;
      list.classList.remove("timer-list-type--ativo");
      list.setAttribute("aria-selected", false);
    });

    // HABILITA OS BOTÕES DA OPCAO DO TIMER
    clickTab.disable = true;
    clickTab.classList.add("timer-list-type--ativo");
    clickTab.setAttribute("aria-selected", true);
  });
});
