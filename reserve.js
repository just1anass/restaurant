// ===== JavaScript simple pour le formulaire de reservation =====

const form      = document.getElementById("reservation-form");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const timeMsg   = document.getElementById("time-feedback");
const alertBox  = document.getElementById("success-alert");
const alertText = document.getElementById("success-text");

// 1) Date minimum = aujourd'hui (heure locale)
function todayString() {
    const d = new Date();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day   = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + month + "-" + day;
}
dateInput.min = todayString();

// 2) Verifier que l'heure respecte les horaires du restaurant
//    Lun-Jeu et Dim : 17:00 - 22:00 | Ven-Sam : 17:00 - 23:00
function checkTime() {
    if (dateInput.value === "" || timeInput.value === "") {
        timeInput.setCustomValidity("");
        return;
    }
    const day = new Date(dateInput.value + "T00:00").getDay(); // 0 = dimanche
    const closing = (day === 5 || day === 6) ? "23:00" : "22:00";

    if (timeInput.value < "17:00" || timeInput.value > closing) {
        const msg = "We are open 17:00 - " + closing + " on this day.";
        timeInput.setCustomValidity(msg);
        timeMsg.textContent = msg;
    } else {
        timeInput.setCustomValidity("");
    }
}
dateInput.addEventListener("change", checkTime);
timeInput.addEventListener("change", checkTime);

// 3) Le telephone accepte seulement des chiffres
document.getElementById("phone").addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
});

// 4) Envoi du formulaire
form.addEventListener("submit", function (event) {
    event.preventDefault();          // on bloque l'envoi normal
    checkTime();

    if (!form.checkValidity()) {     // un champ est invalide
        form.classList.add("was-validated");   // Bootstrap affiche les erreurs
        return;
    }

    // Formulaire valide : message de confirmation
    const name   = document.getElementById("name").value.trim();
    const guests = document.getElementById("guests").value;
    alertText.textContent = "Thank you " + name + "! Your request for " + guests +
        " guest(s) on " + dateInput.value + " at " + timeInput.value +
        " has been received. We will contact you to confirm.";
    alertBox.classList.remove("d-none");
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });

    form.reset();
    form.classList.remove("was-validated");
    document.getElementById("guests").value = 2;
});
