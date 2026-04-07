let nama = localStorage.getItem("nama");
let tinggi = localStorage.getItem("tinggi");
let berat = localStorage.getItem("berat");
let olahraga = localStorage.getItem("olahraga");

document.querySelector(".nama").innerText = nama;
document.getElementById("tinggi").innerText = tinggi + " cm";
document.getElementById("berat").innerText = berat + " kg";

let tinggiMeter = tinggi / 100;
let imt = berat / (tinggiMeter * tinggiMeter);

let faktor = 30;

if (olahraga <= 1) faktor = 25;
else if (olahraga <= 3) faktor = 30;
else if (olahraga <= 5) faktor = 35;
else faktor = 40;

let kalori = berat * faktor;

let caloriBox = document.getElementById("calori");
caloriBox.innerHTML = Math.round(kalori) + " <span class='unitangka'>kcal</span>";

let kategori = "";

if (imt < 18.5) {
    kategori = "Kurus";
    caloriBox.style.color = "#F7C85C";
}
else if (imt < 25) {
    kategori = "Normal";
    caloriBox.style.color = "#399312";
}
else if (imt < 30) {
    kategori = "Gemuk";
    caloriBox.style.color = "#F7C85C";
}
else {
    kategori = "Obesitas";
    caloriBox.style.color = "#d63d3d";
}

caloriBox.style.textShadow = "none";


let protein = 0;

if (olahraga <= 1) protein = berat * 0.8;
else if (olahraga <= 3) protein = berat * 1.2;
else if (olahraga <= 5) protein = berat * 1.5;
else protein = berat * 1.8;

let air = berat * 35;

if (olahraga >= 3) air += 500;
if (olahraga >= 5) air += 500;


document.querySelector(".warnaP").innerHTML =
    Math.round(protein) + " <span class='unitangka'>g</span>";

document.querySelector(".warnaW").innerHTML =
    Math.round(air) + " <span class='unitangka'>ml</span>";


let riwayat = JSON.parse(localStorage.getItem("riwayat")) || [];

let terakhir = riwayat[riwayat.length - 1];

if (!terakhir || terakhir.imt !== imt.toFixed(1)) {
    riwayat.push({
        tanggal: new Date().toLocaleDateString(),
        nama: nama,
        imt: imt.toFixed(1),
        kategori: kategori,
        protein: Math.round(protein),
        air: Math.round(air)
    });

    localStorage.setItem("riwayat", JSON.stringify(riwayat));
}


let tbody = document.querySelector("#riwayat tbody");

function tampilkan() {
    tbody.innerHTML = "";

    riwayat.forEach((item, index) => {
        let row = `
        <tr>
            <td>${item.tanggal}</td>
            <td>${item.nama}</td>
            <td>${item.imt}</td>
            <td>${item.kategori}</td>
            <td>${item.protein}g / ${item.air}ml</td>
            <td>
                <button onclick="edit(${index})">Edit</button>
                <button onclick="hapus(${index})">Hapus</button>
            </td>
        </tr>
        `;
        tbody.innerHTML += row;
    });
}

tampilkan();


function hapus(index) {
    riwayat.splice(index, 1);
    localStorage.setItem("riwayat", JSON.stringify(riwayat));
    tampilkan();
}


function edit(index) {
    let item = riwayat[index];

    let namaBaru = prompt("Edit nama:", item.nama);
    let imtBaru = prompt("Edit IMT:", item.imt);

    if (namaBaru && imtBaru) {
        item.nama = namaBaru;
        item.imt = imtBaru;

        localStorage.setItem("riwayat", JSON.stringify(riwayat));
        tampilkan();
    }
}