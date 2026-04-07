let ProfilePic = document.getElementById("profile-picture");
let savedImage = localStorage.getItem("profilePic");

if (savedImage) {
    ProfilePic.src = savedImage;
}

let output = document.getElementById("output");

let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

function render() {
    let data = JSON.parse(localStorage.getItem("schedule")) || {};

    output.innerHTML = ""; // clear dulu

    let today = new Date();
    let dayIndex = today.getDay();

    document.querySelector(".title-section").innerText = days[dayIndex];

    days.forEach((day, i) => {

        if (!data[day]) return;

        let items = data[day];

        let card = document.createElement("div");
        card.className = "card";

        let title = document.createElement("h2");
        title.innerText = day;
        card.appendChild(title);

        items.forEach((item, index) => {
            let div = document.createElement("div");
            div.className = "item";
            div.innerText = item;

            // restore done
            if (data[day + "_done"] && data[day + "_done"][index]) {
                div.classList.add("done");
            }

            div.onclick = function () {
                div.classList.toggle("done");

                if (!data[day + "_done"]) data[day + "_done"] = [];
                data[day + "_done"][index] = div.classList.contains("done");

                localStorage.setItem("schedule", JSON.stringify(data));
            };

            card.appendChild(div);
        });

        let actions = document.createElement("div");
        actions.className = "card-actions";

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        editBtn.className = "btn-edit";
        editBtn.onclick = () => {
            window.location.href = "make-schedule.html";
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "btn-delete";

        deleteBtn.onclick = () => {
            if (!confirm("Yakin hapus jadwal hari ini?")) return;

            delete data[day]; 
            delete data[day + "_done"];

            localStorage.setItem("schedule", JSON.stringify(data));

            render(); 
        };

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        card.appendChild(actions);
        output.appendChild(card);
    });
}

// RUN
render();