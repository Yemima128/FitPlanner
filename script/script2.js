document.getElementById("input-picture").addEventListener("change", function () {
    let file = this.files[0];
    let preview = document.getElementById("profile-picture");

    if (file) {
        let reader = new FileReader();
        reader.onload = function () {
            preview.src = reader.result;
        };
        reader.readAsDataURL(file);
    }
});


function simpan() {
    let nama = document.getElementById("name").value.trim();
    let tinggi = document.getElementById("height").value.trim();
    let berat = document.getElementById("weight").value.trim();
    let motivasi = document.getElementById("motivation").value.trim();
    let olahraga = document.getElementById("olahraga").value.trim();
    let file = document.getElementById("input-picture").files[0];

    if (!nama || !tinggi || !berat || !motivasi || !olahraga) {
        alert("Semua data harus diisi!");
        return;
    }

    if (tinggi <= 0 || berat <= 0 || olahraga <= 0) {
        alert("Tinggi, berat, dan olahraga harus lebih dari 0!");
        return;
    }

    localStorage.setItem("nama", nama);
    localStorage.setItem("tinggi", tinggi);
    localStorage.setItem("berat", berat);
    localStorage.setItem("motivasi", motivasi);
    localStorage.setItem("olahraga", olahraga);

    if (file) {
        let reader = new FileReader();

        reader.onload = function () {
            localStorage.setItem("foto", reader.result);
            window.location.href = "result.html";
        };

        reader.readAsDataURL(file);
    } else {
        window.location.href = "result.html";
    }
}