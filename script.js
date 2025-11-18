const inputValue = document.getElementById("input");
const addBtn = document.querySelector(".add-btn");
const tskParent = document.querySelector(".output-section");
const tasks = [];

addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  addTask();
});

inputValue.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
  return;
});

// === Functions Area === //

const addTask = () => {
  const task = inputValue.value;
  if (!task) return;

  const tskInItem = `<div class="text"><p>${task}</p></div>
            <div class="btns">
                <button id="done"><i class="ri-checkbox-fill"></i></button>
                <button id="delete"><i class="ri-delete-bin-5-line"></i></button>
            </div>
          </div>`;

  const taskElem = document.createElement("div");
  taskElem.classList.add(`task`);
  // taskElem.classList.add(`task-${idx}`);

  taskElem.innerHTML = tskInItem;
  tskParent.appendChild(taskElem);
  tasks.push(task);
  inputValue.value = "";
};

// => localStorage.setItem("name to set thing",what to set var)
// => localStorage.setItem("tasks",task)

// const allTasks = localStorage.getItem("tasks")

