// Select the form and the elements we need from the HTML.
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const emptyMessage = document.querySelector("#emptyMessage");

// Add a new task when the form is submitted.
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  // Do not add an empty task.
  if (taskText === "") {
    alert("Please type a task first.");
    return;
  }

  const listItem = document.createElement("li");
  listItem.className = "task-item";

  const taskName = document.createElement("span");
  taskName.textContent = taskText;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.textContent = "remove";

  listItem.append(taskName, deleteButton);
  taskList.appendChild(listItem);

  taskInput.value = "";
  updateTaskCount();
});

// Event delegation: handle clicks on Delete buttons, including new ones.
taskList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-button")) {
    event.target.closest(".task-item").remove();
    updateTaskCount();
  }
});

// Keep the task count and empty-state message up to date.
function updateTaskCount() {
  const numberOfTasks = taskList.querySelectorAll(".task-item").length;
  taskCount.textContent = `${numberOfTasks} ${numberOfTasks === 1 ? "task" : "tasks"}`;
  emptyMessage.hidden = numberOfTasks !== 0;
}

// Set the correct count when the page first loads.
updateTaskCount();
