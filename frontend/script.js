// Function to add a new task
function addTask() {

    // Ask user for task name
    let task = prompt("Enter your new task:");

    // Check if task is entered
    if (task != null && task.trim() != "") {

        // Find task list
        let taskList = document.getElementById("taskList");

        // Create new paragraph
        let newTask = document.createElement("p");

        // Add checkbox and task name
        newTask.innerHTML =
            '<input type="checkbox" onchange="updateTasks()"> ' +
            task;

        // Add task to website
        taskList.appendChild(newTask);

        // Update task count
        updateTasks();
    }
}


// Function to update task numbers
function updateTasks() {

    // Get all checkboxes
    let checkboxes = document.querySelectorAll(
        "#taskList input[type='checkbox']"
    );

    // Count total tasks
    let total = checkboxes.length;

    // Count completed tasks
    let completed = 0;

    checkboxes.forEach(function(box) {

        if (box.checked) {
            completed++;
        }

    });

    // Display updated numbers
    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;
}

