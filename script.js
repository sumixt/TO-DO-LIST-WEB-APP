let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (e) {
  tasks = [];
}

const taskList = document.getElementById("taskList");
const progressBar = document.getElementById("progressBar");

const statusCtx = document.getElementById("statusChart").getContext("2d");
const categoryCtx = document.getElementById("categoryChart").getContext("2d");

let statusChart = new Chart(statusCtx, {
  type: "bar",
  data: {
    labels: ["Pending", "Completed"],
    datasets: [{ label: "Tasks", data: [0,0], backgroundColor: ["#ff9800", "#4CAF50"] }]
  },
  options: { responsive: true, scales: { y: { beginAtZero: true } } }
});

let categoryChart = new Chart(categoryCtx, {
  type: "pie",
  data: {
    labels: ["Work","Study","Personal"],
    datasets: [{ data: [0,0,0], backgroundColor: ["#2196F3","#9C27B0","#FFC107"] }]
  },
  options: { responsive: true }
});

function addTask() {
  let text = document.getElementById("task").value.trim();
  let category = document.getElementById("category").value;
  let priority = document.getElementById("priority").value;
  let deadline = document.getElementById("deadline").value;

  if(text === "") return;

  tasks.push({ text, category, priority, deadline, done: false });
  document.getElementById("task").value = "";
  saveAndRender();
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  saveAndRender();
}

function deleteTask(i) {
  tasks.splice(i,1);
  saveAndRender();
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((t,i) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <div>
        <input type="checkbox" ${t.done?"checked":""} onclick="toggleTask(${i})">
        <b>${t.text}</b> - <span class="priority-${t.priority.toLowerCase()}">${t.priority}</span>
        <br><small>${t.category} | Deadline: ${t.deadline || "N/A"}</small>
      </div>
      <button onclick="deleteTask(${i})">X</button>
    `;
    taskList.appendChild(li);
  });
}

function updateProgressAndCharts() {
  let completed = tasks.filter(t=>t.done).length;
  let total = tasks.length;
  let percent = total===0?0:Math.round((completed/total)*100);
  progressBar.style.width = percent+"%";
  progressBar.textContent = percent+"%";

  statusChart.data.datasets[0].data = [total-completed, completed];
  statusChart.update();

  let work = tasks.filter(t=>t.category==="Work").length;
  let study = tasks.filter(t=>t.category==="Study").length;
  let personal = tasks.filter(t=>t.category==="Personal").length;
  categoryChart.data.datasets[0].data = [work, study, personal];
  categoryChart.update();
}

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
  updateProgressAndCharts();
}

saveAndRender();
