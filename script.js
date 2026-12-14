/* ==============================
   ALGEMEEN (alle pagina's)
   Thema, tekstgrootte en taal.
   Elke blok controleert eerst of het element bestaat,
   zodat dit bestand ook op login.html zonder fouten werkt.
================================ */

/* ---------- Thema (donker/licht) ---------- */

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("mundiveo-theme");

// Op elke pagina het opgeslagen thema toepassen (standaard: donker)
if (savedTheme === "light") {
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
}

// De D/L-knop staat alleen op de homepage
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light");

        const isLight = document.body.classList.contains("light");

        localStorage.setItem(
            "mundiveo-theme",
            isLight ? "light" : "dark"
        );

    });
}

/* ---------- Tekstgrootte ---------- */

let fontSize = 16;

const sizeUp = document.getElementById("sizeUp");
const sizeDown = document.getElementById("sizeDown");

if (sizeUp) {
    sizeUp.addEventListener("click", function () {

        fontSize = Math.min(fontSize + 1, 24);

        document.body.style.fontSize = fontSize + "px";

    });
}

if (sizeDown) {
    sizeDown.addEventListener("click", function () {

        fontSize = Math.max(fontSize - 1, 12);

        document.body.style.fontSize = fontSize + "px";

    });
}

/* ---------- Taalkeuze ---------- */

const languageSelect = document.getElementById("language");

if (languageSelect) {
    languageSelect.addEventListener("change", function () {

        document.documentElement.lang = this.value;

        console.log("Selected language:", this.value);

    });
}

/* ==============================
   LOGINPAGINA (login.html)
   Het formulier bestaat alleen op de loginpagina.
================================ */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {

        // Nog geen backend: voorkom alleen dat de pagina herlaadt
        event.preventDefault();

        const email = document.getElementById("email").value;

        console.log("Login attempt:", email);

    });
}

/* ==============================
   SIGNUPPAGINA (signup.html)
   Het formulier bestaat alleen op de signuppagina.
================================ */

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    const signupPassword = document.getElementById("signupPassword");
    const confirmPassword = document.getElementById("confirmPassword");

    // Laat de browser een melding tonen als de wachtwoorden niet overeenkomen
    function checkPasswordsMatch() {

        if (confirmPassword.value !== signupPassword.value) {
            confirmPassword.setCustomValidity("Passwords do not match");
        } else {
            confirmPassword.setCustomValidity("");
        }

    }

    signupPassword.addEventListener("input", checkPasswordsMatch);
    confirmPassword.addEventListener("input", checkPasswordsMatch);

    signupForm.addEventListener("submit", function (event) {

        // Nog geen backend: voorkom alleen dat de pagina herlaadt
        event.preventDefault();

        const username = document.getElementById("username").value;
        const email = document.getElementById("signupEmail").value;

        console.log("Sign up attempt:", username, email);

    });

}
