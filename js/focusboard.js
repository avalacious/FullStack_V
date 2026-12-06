let tasks = JSON.parse(localStorage.getItem("focusboard_tasks")) || [];
let filter = "all";
let form = document.getElementById("task-form");
let input = document.getElementById("task-input");
let priority = document.getElementById("priority-select");
let list = document.getElementById("task-list");
let counter = document.getElementById("task-counter");
function saveTasks() {
    localStorage.setItem("focusboard_tasks", JSON.stringify(tasks));
}
function showTasks() {
    list.innerHTML = "";
    let filteredTasks = tasks.filter(function(task) {
        if (filter == "active") {
            return !task.completed;
        }
        if (filter == "completed") {
            return task.completed;
        }
        return true;
    });
    filteredTasks.forEach(function(task) {
        let li = document.createElement("li");
        li.className = "task-item priority-" + task.priority;
        if (task.completed) {
            li.classList.add("completed");
        }
        let left = document.createElement("div");
        left.className = "task-left";
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.onclick = function() {
            task.completed = checkbox.checked;
            saveTasks();
            showTasks();
        };
        let text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;
        text.ondblclick = function() {
            let newText = prompt("Edit task", task.text);
            if (newText && newText.trim() != "") {
                task.text = newText.trim();
                saveTasks();
                showTasks();
            }
        };
        let badge = document.createElement("span");
        badge.className = "priority-badge";
        badge.textContent = task.priority;
        let del = document.createElement("button");
        del.className = "delete-btn";
        del.textContent = "X";
        del.onclick = function() {
            tasks = tasks.filter(function(t) {
                return t.id != task.id;
            });
            saveTasks();
            showTasks();
        };
        left.appendChild(checkbox);
        left.appendChild(text);
        li.appendChild(left);
        li.appendChild(badge);
        li.appendChild(del);
        list.appendChild(li);
    });
    let remaining = tasks.filter(function(task) {
        return !task.completed;
    }).length;
    counter.textContent = remaining + " tasks remaining";
}
form.onsubmit = function(e) {
    e.preventDefault();
    let text = input.value.trim();
    if (text == "") {
        return;
    }
    let task = {
        id: Date.now(),
        text: text,
        priority: priority.value,
        completed: false
    };
    tasks.push(task);
    saveTasks();
    showTasks();
    form.reset();
};
document.querySelectorAll(".filter-btn").forEach(function(btn) {
    btn.onclick = function() {
        filter = btn.dataset.filter;
        document.querySelectorAll(".filter-btn").forEach(function(b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");
        showTasks();
    };
});
document.getElementById("theme-toggle").onclick = function() {
    document.body.classList.toggle("dark-theme");
    let dark = document.body.classList.contains("dark-theme");
    this.textContent = dark ? "☀ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("focusboard_theme", dark ? "dark" : "light");
};
document.getElementById("clear-completed").onclick = function() {
    tasks = tasks.filter(function(task) {
        return !task.completed;
    });
    saveTasks();
    showTasks();
};
if (localStorage.getItem("focusboard_theme") == "dark") {
    document.body.classList.add("dark-theme");
    document.getElementById("theme-toggle").textContent = "☀ Light Mode";
}
showTasks();