const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearCompleted = document.getElementById("clearCompleted");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-left">
                <input type="checkbox"
                       ${task.completed ? "checked" : ""}
                       data-id="${task.id}">

                <span class="task-text">${task.text}</span>
            </div>

            <div class="actions">

                <button class="edit-btn" data-id="${task.id}">
                    <i class="fas fa-edit"></i>
                </button>

                <button class="delete-btn" data-id="${task.id}">
                    <i class="fas fa-trash"></i>
                </button>

            </div>
        `;

        taskList.appendChild(li);
});

const activeTasks = tasks.filter(task => !task.completed).length;

taskCount.textContent = `${activeTasks} task${activeTasks !== 1 ? "s" : ""} left`;

saveTasks();
}

// Add task
addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });

    taskInput.value = "";

    renderTasks();

});

// Enter key support
taskInput.addEventListener("keypress", function(e){

    if(e.key==="Enter"){
        addBtn.click();
    }

});

// Event Delegation
taskList.addEventListener("click", function(e){

    const id = Number(e.target.closest("button,input")?.dataset.id);

    if(e.target.matches(".delete-btn,.delete-btn *")){

        tasks = tasks.filter(task=>task.id!==id);

    }

    if(e.target.matches(".edit-btn,.edit-btn *")){

        const task = tasks.find(task=>task.id===id);

        const updated = prompt("Edit Task",task.text);

        if(updated!==null && updated.trim()!==""){

            task.text = updated.trim();

        }

    }

    if(e.target.matches("input[type='checkbox']")){

        const task = tasks.find(task=>task.id===id);

        task.completed = e.target.checked;

    }

    renderTasks();

});

// Filter buttons
filterBtns.forEach(btn=>{

    btn.addEventListener("click",()=>{

        filterBtns.forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTasks();

    });

});

// Initial Load
renderTasks();