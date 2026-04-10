let taskInput = document.getElementById("taskInput");
let dateInput = document.getElementById("dateInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let taskCount = document.getElementById("taskCount");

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

    let div = document.createElement("div");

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

    div.appendChild(span);
    div.appendChild(date);

    let actions = document.createElement("div");

    let editBtn = document.createElement("button");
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
    delBtn.textContent = "Delete";
    delBtn.onclick = () => {
      tasks = tasks.filter(t => t !== task);
      saveTasks();
      renderTasks();
    };

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(div);
    li.appendChild(actions);

    taskList.appendChild(li);
  });

  updateCount();
  updateProgress();
}

addBtn.addEventListener("click", () => {
  let text = taskInput.value.trim();
  let date = dateInput.value;

  if (!text) return;

  tasks.push({ text, date, completed: false });

  taskInput.value = "";
  dateInput.value = "";

  saveTasks();
  renderTasks();
});

function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}

renderTasks();