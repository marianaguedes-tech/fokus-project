const form = document.querySelector(".task-form");
const toDoList = document.querySelector(".task-list");

// MENU LIMPAR TASK
const menuTask = document.querySelector(".task-menu");
const menuButtons = document.querySelectorAll(".task-menu .menu-button");

// BOTAO LIMPAR CONCLIDA
const clearCompleted = menuButtons[0];
// BOTAO LIMPAR TODAS
const clearAll = menuButtons[1];

// ADICONAR NOVA TASK
const buttonAddTask = document.querySelector(".add-task-button");
const buttonCancel = document.querySelector("#form-btn-cancel");

let toDos = [];

//FUNCAO DO BOTAO ADICONAR NOVA TASK
function toggleForm() {
  form.hidden = !form.hidden;
  buttonAddTask.hidden = !buttonAddTask.hidden;
}

buttonAddTask.addEventListener("click", toggleForm);

//BOTAO CANCELAR
buttonCancel.addEventListener("click", () => {
  toggleForm();
  form.reset();
});

// FUNCAO DO MENU
function closeTaskMenu() {
  if (menuTask) {
    menuTask.open = false;
  }
}

if (clearCompleted) {
  clearCompleted.addEventListener("click", () => {
    const completedItems = toDoList.querySelectorAll(
      ".task-list-item--complete",
    );

    completedItems.forEach((item) => {
      item.remove();
    });

    closeTaskMenu();
  });
}

if (clearAll) {
  clearAll.addEventListener("click", () => {
    toDoList.innerHTML = "";

    closeTaskMenu();
  });
}

// FUNCAO ATIVA O FORMULARIO
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const toDo = {
    id: Date.now(),
    description: formData.get("task"),
    completed: false,
  };

  const list = renderToDo(toDo);

  toDoList.appendChild(list);

  toDos.push(toDo);

  // Limpa o campo preenchido
  form.reset();
});

// FUNCAO ADICIONA TASK A LISTA
function renderToDo(toDo) {
  const taskList = document.createElement("li");

  // ESTRUTURA DA TASK
  taskList.classList.add("task-list-item");
  if (toDo.completed) {
    taskList.classList.add("task-list-item--complete");
  }

  // BOTAO DE STATUS
  const statusList = document.createElement("button");
  statusList.type = "button";
  statusList.classList.add("task-list-status");
  statusList.setAttribute("aria-pressed", toDo.completed);
  statusList.setAttribute(
    "aria-label",
    toDo.completed
      ? `Marcar '${toDo.description}' como pendente`
      : `Marcar '${toDo.description}' como concluída`,
  );

  statusList.addEventListener("click", () => {
    toDo.completed = !toDo.completed;
    taskList.classList.toggle("task-list-item--complete");
  });

  // ICONE DO BOTAO
  const statusIcon = document.createElement("span");
  statusIcon.classList.add("icon");
  statusIcon.setAttribute("aria-hidden", "true");

  statusList.appendChild(statusIcon);
  taskList.appendChild(statusList);

  // NOME DA TASK
  const taskName = document.createElement("p");
  taskName.classList.add("task-list-description");
  taskName.textContent = toDo.description;

  taskList.appendChild(taskName);

  // BOTAO DE EDITAR
  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.classList.add("task-list-edit");
  editButton.setAttribute("aria-label", `Editar tarefa: ${toDo.description}`);

  // ICONE DO BOTAO EDITAR
  const editIcon = document.createElement("span");
  editIcon.classList.add("icon");
  editIcon.setAttribute("aria-hidden", "true");

  editButton.appendChild(editIcon);
  taskList.appendChild(editButton);

  return taskList;
}

// CRIA TASK USANDO JS
toDos.forEach((toDo) => {
  const task = renderToDo(toDo);

  toDoList.appendChild(task);
});
