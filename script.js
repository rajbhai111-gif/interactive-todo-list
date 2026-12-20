
document.addEventListener("DOMContentLoaded", function () {

    var form = document.getElementById("taskForm");
    var input = document.getElementById("taskInput");
    var list = document.getElementById("taskList");
    var count = document.getElementById("count");
    var clearBtn = document.getElementById("clearBtn");

    var filterButtons = document.querySelectorAll("[data-filter]");

    var tasks = [];
    var currentFilter = "all";

    // Load tasks
    function loadTasks() {
        try {
            var saved = localStorage.getItem("tasks");
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            return [];
        }
    }

    // Save tasks
    function saveTasks() {
        try {
            localStorage.setItem("tasks", JSON.stringify(tasks));
        } catch (error) {
            console.log("LocalStorage unavailable in this preview");
        }
    }

    tasks = loadTasks();

    // Display tasks
    function render() {

        list.innerHTML = "";

        var filtered = tasks.filter(function (task) {

            if (currentFilter === "active") {
                return !task.done;
            }

            if (currentFilter === "done") {
                return task.done;
            }

            return true;
        });

        filtered.forEach(function (task) {

            var li = document.createElement("li");
            li.dataset.id = task.id;

            var span = document.createElement("span");
            span.textContent = task.text;
            span.className = "task-text";

            if (task.done) {
                span.classList.add("completed");
            }

            var doneBtn = document.createElement("button");
            doneBtn.textContent = task.done ? "Undo" : "Done";
            doneBtn.dataset.action = "toggle";

            var deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.dataset.action = "delete";

            li.appendChild(span);
            li.appendChild(doneBtn);
            li.appendChild(deleteBtn);

            list.appendChild(li);

        });

        var remaining = tasks.filter(function (task) {
            return !task.done;
        }).length;

        count.textContent = remaining + " tasks left";
    }

    // Add task
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        var text = input.value.trim();

        if (text === "") {
            alert("Please enter a task!");
            return;
        }

        tasks.push({
            id: Date.now(),
            text: text,
            done: false
        });

        input.value = "";

        saveTasks();
        render();

    });

    // Complete or delete task
    list.addEventListener("click", function (event) {

        var action = event.target.dataset.action;

        if (!action) return;

        var li = event.target.closest("li");
        if (!li) return;

        var id = Number(li.dataset.id);

        if (action === "toggle") {

            tasks.forEach(function (task) {
                if (task.id === id) {
                    task.done = !task.done;
                }
            });

        }

        if (action === "delete") {

            tasks = tasks.filter(function (task) {
                return task.id !== id;
            });

        }

        saveTasks();
        render();

    });

    // Filters
    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            currentFilter = button.dataset.filter;
            render();

        });

    });

    // Clear completed
    clearBtn.addEventListener("click", function () {

        tasks = tasks.filter(function (task) {
            return !task.done;
        });

        saveTasks();
        render();

    });

    render();

});
