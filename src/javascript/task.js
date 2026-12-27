// ELEMENTOS PRINCIPAIS DO FORMULÁRIO E DA LISTA DE TAREFAS
const form = document.querySelector(".task-form");
const formLabel = document.querySelector(".form-label");
const toDoText = document.querySelector("#task-input");
const toDoList = document.querySelector(".task-list");

// MENU LIMPAR TASK
const menuTask = document.querySelector(".task-menu");
const menuButtons = document.querySelectorAll(".task-menu .menu-button");

// BOTAO DO MENU LIMPAR CONCLUIDA E LIMPAR TODAS
const clearCompleted = menuButtons[0];
const clearAll = menuButtons[1];

// BOTÕES DE ABRIR, CANCELAR E DELETAR O FORMULÁRIO
const buttonAddTask = document.querySelector(".add-task-button");
const buttonCancel = document.querySelector("#form-btn-cancel");
const buttonDelete = document.querySelector("#form-btn-delete");

// CHAVE USADA NO LOCALSTORAGE PARA SALVAR AS TAREFAS
const STORAGE_KEY = "fokus_todos";

// SALVA O ARRAY DE TAREFAS NO LOCALSTORAGE
function saveToDos() {
  const data = JSON.stringify(toDos);
  localStorage.setItem(STORAGE_KEY, data);
}

// CARREGA AS TAREFAS SALVAS OU RETORNA ARRAY VAZIO
function loadToDos() {
  const savedData = localStorage.getItem(STORAGE_KEY);

  if (!savedData) {
    return [];
  }

  try {
    const parsed = JSON.parse(savedData);

    if (Array.isArray(parsed)) {
      return parsed;
    }

    return [];
  } catch (error) {
    return [];
  }
}

// ESTADO DAS TAREFAS E DO ITEM ATUALMENTE EM EDIÇÃO
let toDos = loadToDos();
let editingToDo = null;
let editingTaskElement = null;

// FUNCAO DO BOTAO ADICIONAR NOVA TASK
function toggleForm() {
  form.hidden = !form.hidden;
  buttonAddTask.hidden = !buttonAddTask.hidden;
}

// LIMPA O FORMULÁRIO
function resetForm() {
  form.reset();
  formLabel.textContent = "Adicionando tarefa";
  editingToDo = null;
  editingTaskElement = null;
  buttonDelete.hidden = true;
}

// INDICA SE HÁ UMA TAREFA
function hasTaskToEdit() {
  if (editingToDo === null) {
    return false;
  }

  if (editingTaskElement === null) {
    return false;
  }

  return true;
}

// ABRE O FORMULÁRIO EM MODO DE CRIAÇÃO
buttonAddTask.addEventListener("click", () => {
  resetForm();
  toggleForm();
  toDoText.focus();
});

// BOTAO CANCELAR
buttonCancel.addEventListener("click", () => {
  toggleForm();
  resetForm();
});

// BOTAO DELETAR
buttonDelete.addEventListener("click", () => {
  if (editingToDo) {
    toDos = toDos.filter((t) => t !== editingToDo);
    saveToDos();
  }

  if (editingTaskElement) {
    editingTaskElement.remove();
  }

  resetForm();
  toggleForm();
});

// FUNCAO DO MENU
function closeTaskMenu() {
  if (menuTask) {
    menuTask.open = false;
  }
}

// REMOVE APENAS OS ITENS MARCADOS COMO CONCLUÍDOS
if (clearCompleted) {
  clearCompleted.addEventListener("click", () => {
    const completedItems = toDoList.querySelectorAll(
      ".task-list-item--complete",
    );

    completedItems.forEach((item) => {
      item.remove();
    });

    toDos = toDos.filter((toDo) => !toDo.completed);
    saveToDos();

    closeTaskMenu();
  });
}

// REMOVE TODAS AS TAREFAS DA LISTA
if (clearAll) {
  clearAll.addEventListener("click", () => {
    toDoList.innerHTML = "";

    toDos = [];
    saveToDos();
    closeTaskMenu();
  });
}

// RETORNA O TEXTO DE ACESSIBILIDADE
function getStatusLabel(toDo) {
  if (toDo.completed) {
    return `Marcar '${toDo.description}' como pendente`;
  }

  return `Marcar '${toDo.description}' como concluída`;
}

// ATUALIZA O TEXTO VISÍVEL
function updateTaskElement(taskElement, toDo) {
  const taskName = taskElement.querySelector(".task-list-description");
  const editBtn = taskElement.querySelector(".task-list-edit");
  const statusBtn = taskElement.querySelector(".task-list-status");

  if (taskName) {
    taskName.textContent = toDo.description;
  }

  if (editBtn) {
    editBtn.setAttribute("aria-label", `Editar tarefa: ${toDo.description}`);
  }

  if (statusBtn) {
    statusBtn.setAttribute("aria-label", getStatusLabel(toDo));
  }
}

// LISTA DE TAREFA
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  let description = "";

  if (formData.get("task")) {
    description = formData.get("task").trim();
  }

  // IGNORA ENVIOS VAZIOS
  if (!description) {
    return;
  }

  // MANTÉM O ITEM EXISTENTE E ATUALIZA APENAS O NOME
  if (hasTaskToEdit()) {
    editingToDo.description = description;
    updateTaskElement(editingTaskElement, editingToDo);
    saveToDos();
  } else {
    // CRIA UM NOVO OBJETO DE TAREFA
    const newToDo = {
      id: Date.now(),
      description,
      completed: false,
    };

    const taskElement = renderToDo(newToDo);
    toDoList.appendChild(taskElement);
    toDos.push(newToDo);
    saveToDos();
  }

  // LIMPA O CAMPO PREENCHIDO
  resetForm();
  toggleForm();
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
  statusList.setAttribute("aria-pressed", String(toDo.completed));
  statusList.setAttribute("aria-label", getStatusLabel(toDo));

  statusList.addEventListener("click", () => {
    toDo.completed = !toDo.completed;
    taskList.classList.toggle("task-list-item--complete", toDo.completed);
    statusList.setAttribute("aria-pressed", String(toDo.completed));
    statusList.setAttribute("aria-label", getStatusLabel(toDo));
    saveToDos();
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

  editButton.addEventListener("click", () => {
    editingToDo = toDo;
    editingTaskElement = taskList;

    if (form.hidden) {
      toggleForm();
    }

    buttonDelete.hidden = false;
    formLabel.textContent = "Editando tarefa";
    toDoText.value = toDo.description;
    toDoText.focus();
  });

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
