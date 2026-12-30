"use strict";

// The name under which tasks are saved in LocalStorage
const STORAGE_KEY = "taskflow.tasks";

// ---------- Page elements ----------
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const errorMessage = document.getElementById("error-message");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");

// Every task looks like: { id: "123-abc", text: "Study", completed: false }
let tasks = loadTasks();

// ---------- LocalStorage ----------

// Read saved tasks. Returns an empty list if nothing valid is stored.
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    // Keep only items that have the shape we expect
    return saved.filter((task) => task && typeof task.id === "string" && typeof task.text === "string");
  } catch (error) {
    // Damaged data or blocked storage should not break the app
    return [];
  }
}

// LocalStorage holds only text, so convert the array with JSON.stringify
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    errorMessage.textContent = "Your browser blocked saving. Tasks will be lost on refresh.";
  }
}

// ---------- Display ----------

// Build one list item. textContent keeps typed HTML from running as code.
function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = "task";
  item.dataset.id = task.id;
  item.classList.toggle("completed", Boolean(task.completed));

  const label = document.createElement("label");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = Boolean(task.completed);

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "🗑️";
  deleteButton.setAttribute("aria-label", `Delete task: ${task.text}`);

  label.append(checkbox, text);
  item.append(label, deleteButton);
  return item;
}

// Update the three counters and the empty message
function updateSummary() {
  const completed = tasks.filter((task) => task.completed).length;
  totalCount.textContent = tasks.length;
  completedCount.textContent = completed;
  pendingCount.textContent = tasks.length - completed;
  emptyState.hidden = tasks.length > 0;
}

// Draw the whole list (used when the page loads)
function renderTasks() {
  taskList.replaceChildren(...tasks.map(createTaskElement));
  updateSummary();
}

// ---------- Actions ----------

function showError(message) {
  errorMessage.textContent = message;
  input.setAttribute("aria-invalid", "true");
  input.focus();
}

function clearError() {
  errorMessage.textContent = "";
  input.removeAttribute("aria-invalid");
}

function addTask(text) {
  const task = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    text: text,
    completed: false,
  };
  tasks.push(task);

  const item = createTaskElement(task);
  item.classList.add("new"); // animate only the new task
  taskList.append(item);

  updateSummary();
  saveTasks();
}

// ---------- Event listeners ----------

// Runs for both the Enter key and the Add button
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  const text = input.value.trim(); // remove spaces at both ends

  if (text === "") {
    showError("Please type a task before adding.");
    return;
  }

  clearError();
  input.value = "";
  input.focus();
  addTask(text);
});

input.addEventListener("input", clearError);

// One listener on the list handles every checkbox (event delegation)
taskList.addEventListener("change", (event) => {
  const item = event.target.closest(".task");
  const task = tasks.find((t) => t.id === item.dataset.id);
  if (!task) return;

  task.completed = event.target.checked;
  item.classList.toggle("completed", task.completed);
  updateSummary();
  saveTasks();
});

// One listener handles every delete button
taskList.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-btn");
  if (!button) return;

  const item = button.closest(".task");
  tasks = tasks.filter((task) => task.id !== item.dataset.id);

  // Move keyboard focus somewhere sensible before removing the item
  const neighbour = item.nextElementSibling || item.previousElementSibling;
  item.remove();
  (neighbour ? neighbour.querySelector(".delete-btn") : input).focus();

  updateSummary();
  saveTasks();
});

// Keep two open tabs in step with each other
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) {
    tasks = loadTasks();
    renderTasks();
  }
});

// ---------- Start the app ----------
document.getElementById("today").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
});
renderTasks();
