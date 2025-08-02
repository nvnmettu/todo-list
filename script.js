
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render saved todos
todos.forEach((todo) => addTodoToDOM(todo.text, todo.completed));

addBtn.addEventListener("click", () => {
  const task = input.value.trim();
  if (task !== "") {
    addTodoToDOM(task);
    saveToLocalStorage(task);
    input.value = "";
  }
});

function addTodoToDOM(task, completed = false) {
  const li = document.createElement("li");
  li.textContent = task;
  if (completed) li.classList.add("completed");

  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateLocalStorage();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateLocalStorage();
  });

  li.appendChild(deleteBtn);
  todoList.appendChild(li);
}

function saveToLocalStorage(task) {
  todos.push({ text: task, completed: false });
  localStorage.setItem("todos", JSON.stringify(todos));
}

function updateLocalStorage() {
  const allTasks = document.querySelectorAll("#todo-list li");
  todos = Array.from(allTasks).map((li) => ({
    text: li.childNodes[0].nodeValue.trim(),
    completed: li.classList.contains("completed"),
  }));
  localStorage.setItem("todos", JSON.stringify(todos));
}
