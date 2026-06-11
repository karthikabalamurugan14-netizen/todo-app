let tasks = [];
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");

// load localStorage
window.onload = () => {
    const data = localStorage.getItem("tasks");
    tasks = data ? JSON.parse(data) : [];
    renderTasks();
};

// save
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// add task
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    if (!text) return;

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    renderTasks();
});

// render
function renderTasks() {
    taskList.innerHTML = "";

    let filtered = tasks;

    if (currentFilter === "active") {
        filtered = tasks.filter(t => !t.completed);
    }

    if (currentFilter === "completed") {
        filtered = tasks.filter(t => t.completed);
    }

    filtered.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
      <span class="task-text ${task.completed ? "done" : ""}" data-id="${task.id}">
        ${task.text}
      </span>
      <button class="delete" data-id="${task.id}">Delete</button>
    `;

        taskList.appendChild(li);
    });
}

// FIXED EVENT HANDLING (IMPORTANT)
taskList.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);

    // DELETE FIX
    if (e.target.classList.contains("delete")) {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
        return;
    }

    // TOGGLE COMPLETE FIX
    if (e.target.classList.contains("task-text")) {
        tasks = tasks.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        saveTasks();
        renderTasks();
    }
});

// filters
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});