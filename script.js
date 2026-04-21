
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234") {
        document.getElementById("mainApp").style.display = "block";
    } else {
        alert("Wrong login");
    }
}

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    showTasks();
    input.value = "";
}

function showTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(function(task) {
        let li = document.createElement("li");
        li.textContent = task;
        list.appendChild(li);
    });
}

window.onload = showTasks;
