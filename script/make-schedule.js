let days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
let index = 0;
let saved = localStorage.getItem("schedule");

let schedule = saved ? JSON.parse(saved) : {
    Monday: null,
    Tuesday: null,
    Wednesday: null,
    Thursday: null,
    Friday: null,
    Saturday: null,
    Sunday: null
};

function saveData() {
    localStorage.setItem("schedule", JSON.stringify(schedule));
}

function render() {
    let current = days[index];
    document.getElementById("currentDay").innerText = current;
    document.getElementById("prevDay").innerText = days[(index - 1 + 7) % 7];
    document.getElementById("nextDay").innerText = days[(index + 1) % 7];
    let content = document.getElementById("content");
    let generateBtn = document.getElementById("generateBtn");
    content.innerHTML = "";

    if (!schedule[current] || schedule[current].length === 0) {
        content.innerHTML = `
            <div class="input-meal">
                <input type="number" id="mealCount" placeholder="How many meals?" min="1">
            </div>
        `;
        generateBtn.style.display = "block";
    } else {
        schedule[current].forEach((item, i) => {
            let input = document.createElement("input");
            input.className = "input-data";
            input.value = item;

            input.oninput = function() {
                schedule[current][i] = input.value;
                saveData();
            };

            content.appendChild(input);
        });
        generateBtn.style.display = "none";
    }
}

function generate() {
    let input = document.getElementById("mealCount");
    if (!input) {
        alert("Isi jumlah meal dulu");
        return;
    }

    let count = parseInt(input.value);
    if (!count || count <= 0) {
        alert("Masukkan jumlah meal dulu");
        return;
    }

    let current = days[index];
    let meals = [];
    for (let i = 1; i <= count; i++) {
        meals.push("Meal " + i);
    }

    meals.push("Workout");
    schedule[current] = meals;
    saveData();
    render();
}

function next() {
    index = (index + 1) % 7;
    render();
}

function prev() {
    index = (index - 1 + 7) % 7;
    render();
}

function goNext() {
    window.location.href = "final-schedule.html";
}

render();