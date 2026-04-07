let foto = localStorage.getItem("foto");

let profile = document.getElementById("profile-picture");

if (foto) {
    profile.src = foto;
}