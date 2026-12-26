// Add a new task
function addTask() {
    const task = prompt("Enter your new task:");

    if (task === null || task.trim() === "") {
        return;
    }

    const newTask = document.createElement("p");
    newTask.innerHTML = '<input type="checkbox" onchange="updateTasks()"> ';
    newTask.append(task.trim());

    document.getElementById("taskList").appendChild(newTask);
    updateTasks();
}

// Update the task numbers
function updateTasks() {
    const boxes = document.querySelectorAll("#taskList input[type='checkbox']");
    const completed = document.querySelectorAll("#taskList input:checked");

    document.getElementById("totalTasks").innerText = boxes.length;
    document.getElementById("completedTasks").innerText = completed.length;
}