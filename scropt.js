let taskInput = document.getElementById("taskInput");
let startDateInput = document.getElementById("startDateInput");
let dueDateInput = document.getElementById("dueDateInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");

// Set minimum date to today
let today = new Date().toISOString().split('T')[0];
startDateInput.min = today;
dueDateInput.min = today;

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCount() {
  taskCount.textContent = tasks.length;
}

function updateProgress() {
  let completed = tasks.filter(t => t.completed).length;
  let total = tasks.length;

  let percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  let bar = document.getElementById("progressBar");

  bar.style.width = percent + "%";

  // Dynamic colors
  if (percent < 40) bar.style.background = "#ff6b6b";
  else if (percent < 80) bar.style.background = "#f7b801";
  else bar.style.background = "#2ecc71";

  document.getElementById("progressText").textContent = percent + "% completed";
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    let li = document.createElement("li");

    let mainDiv = document.createElement("div");
    mainDiv.style.display = "flex";
    mainDiv.style.justifyContent = "space-between";
    mainDiv.style.alignItems = "center";
    mainDiv.style.width = "100%";

    let taskDiv = document.createElement("div");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    let span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) span.classList.add("completed");

    span.addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    let date = document.createElement("div");
    date.classList.add("date");
    date.textContent = task.date ? "Due: " + task.date : "";

    taskDiv.appendChild(checkbox);
    taskDiv.appendChild(span);
    taskDiv.appendChild(date);

    let actions = document.createElement("div");
    actions.classList.add("actions");

    let editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      let newText = prompt("Edit task:", task.text);
      if (newText) {
        task.text = newText;
        saveTasks();
        renderTasks();
      }
    };

    let delBtn = document.createElement("button");
    delBtn.classList.add("delete-btn");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => {
      tasks = tasks.filter(t => t !== task);
      saveTasks();
      renderTasks();
    };

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    mainDiv.appendChild(taskDiv);
    mainDiv.appendChild(actions);

    li.appendChild(mainDiv);

    taskList.appendChild(li);
  });

  updateCount();
  updateProgress();
}

addBtn.addEventListener("click", () => {
  let text = taskInput.value.trim();
  let date = dueDateInput.value;

  if (!text) return;

  tasks.push({ text, date, completed: false });

  taskInput.value = "";
  startDateInput.value = "";
  dueDateInput.value = "";

  saveTasks();
  renderTasks();
});

function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}

renderTasks();