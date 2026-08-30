const tasksData = {};

const todo = document.getElementById("todo");
const progress = document.getElementById("progress");
const done = document.getElementById("done");
let dragElement = null;

function attachTaskEvents(template) {
  template.addEventListener("drag", (e) => {
    e.preventDefault();
    dragElement = template;
  });

  const deleteButton = template.querySelector("button");
  deleteButton.addEventListener("click", () => {
    template.remove();
    updateCounts();
  });
}

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));
  for (const col in data) {
    const column = document.getElementById(col);
    data[col].forEach((task) => {
      const template = document.createElement("div");
      template.classList.add("task");
      template.setAttribute("draggable", "true");
      template.innerHTML = `
        <h2>${task.title}</h2>
        <p>${task.desc}</p>
        <button>Delete</button>
      `;
      attachTaskEvents(template);
      column.appendChild(template);
    });
  }
}

const tasks = document.querySelectorAll(".task");

tasks.forEach(task => {
  attachTaskEvents(task);
});

function dragAndDrop(column) {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  })
  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  })
  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  })
  column.addEventListener("drop", (e) => {
    e.preventDefault();
    column.appendChild(dragElement);
    column.classList.remove("hover-over");
    updateCounts();
  })
}

dragAndDrop(todo);
dragAndDrop(progress);
dragAndDrop(done);

updateCounts();

const toggleModalButton = document.getElementById("toggle-modal");
const bgModal = document.querySelector(".bg");
const modal = document.querySelector(".modal");

toggleModalButton.addEventListener("click", () => {
  modal.classList.add("active");
})

bgModal.addEventListener("click", () => {
  modal.classList.remove("active");
})

const addTaskButton = document.getElementById("add-new-task");

addTaskButton.addEventListener("click", () => {
  const taskTitle = document.getElementById("task-title").value;
  const taskDescription = document.getElementById("task-description").value;
  
  if (!taskTitle.trim()) return; 

  const template = document.createElement("div");
  template.classList.add("task");
  template.setAttribute("draggable", "true");
  template.innerHTML = `
    <h2>${taskTitle}</h2>
    <p>${taskDescription}</p>
    <button>Delete</button>
  `;
  
  attachTaskEvents(template);
  todo.appendChild(template);
  modal.classList.remove("active");  
  updateCounts();  
  document.getElementById("task-title").value = "";
  document.getElementById("task-description").value = "";         
})

function updateCounts() {
  [todo, progress, done].forEach((column) => {
    const tasks = column.querySelectorAll(".task");
    const count = column.querySelector(".count");
    tasksData[column.id] = Array.from(tasks).map(task => {
      return {
        title : task.querySelector("h2").innerText,
        desc : task.querySelector("p").innerText
      }
    })
    localStorage.setItem("tasks", JSON.stringify(tasksData));
    if (count) {
      count.innerText = tasks.length;
    }
  });
}