const addBtn = document.getElementById("addTask");
const deleteAllBtn = document.getElementById("deleteAll");
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");

function renderTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="no-task">No task found</td></tr>`;
    return;
  }

  tasks.forEach((task, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${task.text}</td>
      <td>${task.dueDate || "-"}</td>
      <td>${task.completed ? "Completed" : "Pending"}</td>
      <td>
        <button class="action-btn" onclick="toggleStatus(${index})">✔</button>
        <button class="action-btn" onclick="deleteTask(${index})">🗑</button>
      </td>
    `;
    taskList.appendChild(tr);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  const dueDate = dueDateInput.value;

  if (!text) return;

  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text, dueDate, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));

  taskInput.value = "";
  dueDateInput.value = "";
  renderTasks();
}

function deleteTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteAll() {
  localStorage.removeItem("tasks");
  renderTasks();
}

function toggleStatus(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

addBtn.addEventListener("click", addTask);
deleteAllBtn.addEventListener("click", deleteAll);

document.addEventListener("DOMContentLoaded", renderTasks);