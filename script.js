// Mini Task Tracker
// Features will be added using separate Git branches.
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function addTask() {
    const taskText = taskInput.value.trim();

    // Check if the input is empty
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Add the task text to the list item
    li.textContent = taskText;

    // Display the task on the webpage
    taskList.appendChild(li);

    // Clear the input box
    taskInput.value = "";
}

// When the button is clicked
addTaskBtn.addEventListener("click", addTask);

// When Enter is pressed
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});