let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

document.getElementById("addTask").addEventListener("click", () => {
  const title = document.getElementById("title").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const duration = document.getElementById("duration").value.trim();
  const comment = document.getElementById("comment").value.trim();

  if (title === "") return alert("Task title is required!");

  const task = { title, date, time, duration, comment };
  tasks.push(task);
  saveTasksToLocalStorage();  // Save tasks to localStorage
  renderTasks(tasks);
  clearForm();
});

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("date").value = "";
  document.getElementById("time").value = "";
  document.getElementById("duration").value = "";
  document.getElementById("comment").value = "";
}

function renderTasks(taskArray) {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  taskArray.forEach((task, index) => {
    const taskElement = document.createElement("div");
    taskElement.className = "task";

    taskElement.innerHTML = `
      <h3>${task.title} ${getStatusBadge(task.date)}</h3>
      <p><strong>Date:</strong> ${task.date}</p>
      <p><strong>Time:</strong> ${task.time}</p>
      <p><strong>Duration:</strong> ${task.duration}</p>
      <p><strong>Comment:</strong> ${task.comment}</p>
    `;

    taskList.appendChild(taskElement);
  });
}

function getStatusBadge(dueDate) {
  if (!dueDate) return "";
  const today = new Date();
  const taskDate = new Date(dueDate + "T00:00");

  if (taskDate < new Date(today.setHours(0,0,0,0))) return '<span class="badge overdue">Overdue</span>';
  if (taskDate.toDateString() === new Date().toDateString()) return '<span class="badge today">Today</span>';
  return '<span class="badge upcoming">Upcoming</span>';
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = tasks.filter(task =>
    task.title.toLowerCase().includes(query) ||
    task.comment.toLowerCase().includes(query)
  );
  renderTasks(filtered);
});

document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function saveTasksToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load the tasks from localStorage when the page is loaded
window.onload = () => {
  renderTasks(tasks);
};
