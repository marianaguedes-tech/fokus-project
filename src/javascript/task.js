const form = document.querySelector(".task-form");
const toDoList = document.querySelector(".task-list");

const toDos = [];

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

  console.log(toDos);
});

// ADICIONA TASK A LISTA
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
