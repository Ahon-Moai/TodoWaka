const todoForm = document.querySelector("form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
todoForm.addEventListener("submit", addTask);
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function showTasks() {
  todoList.innerHTML = "";
  tasks.forEach((item, index) => {
    todoList.innerHTML += `
      <div class="task">
          <div class="task-info">
            <input type="checkbox" name="" id="" />
            <p>${item}</p>
          </div>
          <i onclick="removeTask(${index})" class="fa-solid fa-trash"></i>
        </div>
    `;
  });
}

function addTask(e) {
  e.preventDefault();
  let taskValue = todoInput.value;
  if (taskValue === "") return;
  tasks.push(taskValue);
  todoInput.value = "";
  saveTasks();
  showTasks();
}
function removeTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  showTasks();
}

showTasks();
