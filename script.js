
// LIFESYNC - PERSONAL GROWTH TRACKER


// 1. GET SAVED DATA FROM LOCAL STORAGE

let goals = JSON.parse(localStorage.getItem("goals")) || [];

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let journals = JSON.parse(localStorage.getItem("journals")) || [];


// 2. SAVE ALL DATA

function saveData() {

    localStorage.setItem("goals", JSON.stringify(goals));

    localStorage.setItem("tasks", JSON.stringify(tasks));

    localStorage.setItem("journals", JSON.stringify(journals));

}


// 3. CHANGE WEBSITE PAGES

function showPage(pageName) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {

        page.classList.add("hidden");

    });

    document.getElementById(pageName).classList.remove("hidden");

}


// 4. CHANGE THEME

function changeTheme() {

    document.body.classList.toggle("dark");

}


// 5. DAILY DATE AND QUOTE

document.getElementById("todayDate").textContent =
    new Date().toDateString();

let quotes = [

    "Small steps every day lead to big changes.",

    "Believe in your ability to grow.",

    "Progress is better than perfection.",

    "Take your time. Your journey is your own.",

    "Every day is a new opportunity."

];

let today = new Date().getDate();

document.getElementById("dailyQuote").textContent =
    quotes[today % quotes.length];


// 6. ADD A GOAL

document.getElementById("goalForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("goalInput").value;

    let category = document.getElementById("goalCategory").value;

    let priority = document.getElementById("goalPriority").value;

    let date = document.getElementById("goalDate").value;

    goals.push({

        name: name,
        category: category,
        priority: priority,
        date: date,
        completed: false

    });

    saveData();

    displayGoals();

    this.reset();

});


// 7. DISPLAY GOALS

function displayGoals() {

    let list = document.getElementById("goalList");

    let filter = document.getElementById("goalFilter").value;

    list.innerHTML = "";

    goals.forEach(function(goal, index) {

        if (filter === "pending" && goal.completed) {
            return;
        }

        if (filter === "completed" && !goal.completed) {
            return;
        }

        let item = document.createElement("div");

        item.className = "item";

        let left = document.createElement("div");

        left.className = "item-left";

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = goal.completed;

        checkbox.addEventListener("change", function() {

            goals[index].completed = checkbox.checked;

            saveData();

            displayGoals();

        });

        let details = document.createElement("div");

        details.className = "item-details";

        let name = document.createElement("span");

        name.textContent = goal.name;

        if (goal.completed) {
            name.className = "completed";
        }

        let category = document.createElement("p");

        category.className = "category";

        category.textContent = goal.category;

        let priority = document.createElement("small");

        priority.className = "priority";

        priority.textContent = "Priority: " + goal.priority;

        let date = document.createElement("p");

        date.className = "category";

        date.textContent = goal.date ? "Target: " + goal.date : "No target date";

        details.appendChild(name);

        details.appendChild(category);

        details.appendChild(priority);

        details.appendChild(date);

        left.appendChild(checkbox);

        left.appendChild(details);


        // EDIT BUTTON

        let editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {

            let newName = prompt("Edit your goal:", goal.name);

            if (newName !== null && newName.trim() !== "") {

                goals[index].name = newName.trim();

                saveData();

                displayGoals();

            }

        });


        // DELETE BUTTON

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            goals.splice(index, 1);

            saveData();

            displayGoals();

        });

        item.appendChild(left);

        item.appendChild(editButton);

        item.appendChild(deleteButton);

        list.appendChild(item);

    });

    updateProgress();

}


// GOAL FILTER

document.getElementById("goalFilter").addEventListener("change", displayGoals);


// 8. ADD A TASK

document.getElementById("taskForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("taskInput").value;

    let date = document.getElementById("taskDate").value;

    let priority = document.getElementById("taskPriority").value;

    tasks.push({

        name: name,
        date: date,
        priority: priority,
        completed: false

    });

    saveData();

    displayTasks();

    this.reset();

});


// 9. DISPLAY TASKS

function displayTasks() {

    let list = document.getElementById("taskList");

    let filter = document.getElementById("taskFilter").value;

    list.innerHTML = "";

    tasks.forEach(function(task, index) {

        if (filter === "pending" && task.completed) {
            return;
        }

        if (filter === "completed" && !task.completed) {
            return;
        }

        let item = document.createElement("div");

        item.className = "item";

        let left = document.createElement("div");

        left.className = "item-left";

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            tasks[index].completed = checkbox.checked;

            saveData();

            displayTasks();

        });

        let details = document.createElement("div");

        details.className = "item-details";

        let name = document.createElement("span");

        name.textContent = task.name;

        if (task.completed) {
            name.className = "completed";
        }

        let date = document.createElement("p");

        date.className = "category";

        date.textContent = "Date: " + task.date;

        let priority = document.createElement("small");

        priority.className = "priority";

        priority.textContent = "Priority: " + task.priority;

        let overdue = document.createElement("p");

        overdue.className = "category";

        if (!task.completed && task.date < new Date().toLocaleDateString("en-CA")) {

            overdue.textContent = "Overdue!";

        }

        details.appendChild(name);

        details.appendChild(date);

        details.appendChild(priority);

        details.appendChild(overdue);

        left.appendChild(checkbox);

        left.appendChild(details);


        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            tasks.splice(index, 1);

            saveData();

            displayTasks();

        });

        item.appendChild(left);

        item.appendChild(deleteButton);

        list.appendChild(item);

    });

    updateProgress();

}


// TASK FILTER

document.getElementById("taskFilter").addEventListener("change", displayTasks);


// 10. ADD JOURNAL ENTRY

document.getElementById("journalForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let mood = document.getElementById("moodInput").value;

    let thought = document.getElementById("journalInput").value;

    journals.push({

        mood: mood,
        thought: thought,
        date: new Date().toLocaleDateString()

    });

    saveData();

    displayJournals();

    this.reset();

});


// 11. DISPLAY JOURNAL ENTRIES

function displayJournals() {

    let list = document.getElementById("journalList");

    let search = document.getElementById("journalSearch").value.toLowerCase();

    let moodFilter = document.getElementById("moodFilter").value;

    list.innerHTML = "";

    journals.forEach(function(entry, index) {

        if (!entry.thought.toLowerCase().includes(search)) {
            return;
        }

        if (moodFilter !== "all" && entry.mood !== moodFilter) {
            return;
        }

        let box = document.createElement("div");

        box.className = "journal-entry";

        let heading = document.createElement("h3");

        heading.textContent = entry.mood;

        let date = document.createElement("small");

        date.textContent = entry.date;

        let paragraph = document.createElement("p");

        paragraph.textContent = entry.thought;


        // EDIT JOURNAL

        let editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {

            let newThought = prompt("Edit your journal:", entry.thought);

            if (newThought !== null && newThought.trim() !== "") {

                journals[index].thought = newThought.trim();

                saveData();

                displayJournals();

            }

        });


        // DELETE JOURNAL

        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            journals.splice(index, 1);

            saveData();

            displayJournals();

        });

        box.appendChild(heading);

        box.appendChild(date);

        box.appendChild(paragraph);

        box.appendChild(editButton);

        box.appendChild(deleteButton);

        list.appendChild(box);

    });

    updateProgress();

}


// JOURNAL SEARCH AND MOOD FILTER

document.getElementById("journalSearch").addEventListener("input", displayJournals);

document.getElementById("moodFilter").addEventListener("change", displayJournals);


// 12. UPDATE PROGRESS

function updateProgress() {

    let completedGoals = goals.filter(function(goal) {

        return goal.completed;

    }).length;
    let completedTasks = tasks.filter(function(task) {
        return task.completed;
    }).length;
    let goalPercentage = 0;
    let taskPercentage = 0;
    if (goals.length > 0) {
        goalPercentage = Math.round(
            (completedGoals / goals.length) * 100
        );
    }
    if (tasks.length > 0) {
        taskPercentage = Math.round(
            (completedTasks / tasks.length) * 100
        );
    }
    // HOME COUNTS
    document.getElementById("goalCount").textContent = goals.length;
    document.getElementById("taskCount").textContent = completedTasks;
    document.getElementById("journalCount").textContent = journals.length;
    // PROGRESS PAGE
    document.getElementById("completedGoals").textContent = completedGoals;
    document.getElementById("completedTasks").textContent = completedTasks;
    document.getElementById("totalJournals").textContent = journals.length;
    document.getElementById("goalProgressText").textContent =
        goalPercentage + "% Completed";
    document.getElementById("taskProgressText").textContent =
        taskPercentage + "% Completed";
    document.getElementById("goalProgressBar").style.width =
        goalPercentage + "%";
    document.getElementById("taskProgressBar").style.width =
        taskPercentage + "%";
    // HOME OVERALL PROGRESS
    let totalItems = goals.length + tasks.length;
    let completedItems = completedGoals + completedTasks;
    let overallPercentage = 0;
    if (totalItems > 0) {
        overallPercentage = Math.round(
            (completedItems / totalItems) * 100
        );
    }
    document.getElementById("homeProgress").textContent =
        overallPercentage + "% Completed";
    document.getElementById("homeProgressBar").style.width =
        overallPercentage + "%";
    // MOOD SUMMARY
    let moodSummary = document.getElementById("moodSummary");
    moodSummary.innerHTML = "";
    let moods = ["Happy", "Calm", "Okay", "Sad", "Excited"];
    moods.forEach(function(mood) {
        let count = journals.filter(function(entry) {
            return entry.mood === mood;
        }).length;
        let paragraph = document.createElement("p");
        paragraph.textContent = mood + ": " + count + " entries";
        moodSummary.appendChild(paragraph);
    });
}
// 13. LOAD SAVED INFORMATION WHEN WEBSITE OPENS
displayGoals();
displayTasks();
displayJournals();
updateProgress();
