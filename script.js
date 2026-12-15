/* ==============================
   ALGEMEEN (alle pagina's)
   Thema, tekstgrootte en taal.
   Elk blok controleert eerst of het element bestaat,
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

/* ---------- Taal (automatisch op basis van de browser) ---------- */

// Alle teksten per taal. De sleutels komen overeen met data-i18n in de HTML.
const translations = {
    en: {
        titleLogin: "Sign in - Mundiveo",
        titleSignup: "Sign up - Mundiveo",
        search: "Search...",
        signin: "Sign in",
        signup: "Sign up",
        subscribers: "Subscribers",
        subscriptions: "Subscriptions",
        signinPrompt: "Sign in to follow channels and see their latest videos here.",
        trending: "Trending videos in your region",
        recommended: "Recommended videos based on your watch history",
        newSubs: "New from your subscriptions",
        popular: "Popular worldwide",
        rights: "All rights reserved.",
        gdpr: "Redirect to the official GDPR document by clicking HERE",
        loginSubtitle: "Welcome back to Mundiveo",
        signupSubtitle: "Create your Mundiveo account",
        email: "Email",
        password: "Password",
        passwordPlaceholder: "Your password",
        username: "Username",
        usernamePlaceholder: "Your username",
        passwordMin: "At least 8 characters",
        confirmPassword: "Confirm password",
        confirmPlaceholder: "Repeat your password",
        noAccount: "Don't have an account?",
        haveAccount: "Already have an account?",
        passwordMismatch: "Passwords do not match",
        title: "Title",
        channel: "Channel",
        views: "Views",
        channelInitial: "C",
        thumbnail: "Video thumbnail placeholder",
        emailPlaceholder: "you@example.com"
    },
    nl: {
        titleLogin: "Inloggen - Mundiveo",
        titleSignup: "Registreren - Mundiveo",
        search: "Zoeken...",
        signin: "Inloggen",
        signup: "Registreren",
        subscribers: "Abonnees",
        subscriptions: "Abonnementen",
        signinPrompt: "Log in om kanalen te volgen en hun nieuwste video's hier te zien.",
        trending: "Trending video's in jouw regio",
        recommended: "Aanbevolen video's op basis van je kijkgeschiedenis",
        newSubs: "Nieuw van je abonnementen",
        popular: "Wereldwijd populair",
        rights: "Alle rechten voorbehouden.",
        gdpr: "Ga naar het officiële AVG-document door HIER te klikken",
        loginSubtitle: "Welkom terug bij Mundiveo",
        signupSubtitle: "Maak je Mundiveo-account aan",
        email: "E-mail",
        password: "Wachtwoord",
        passwordPlaceholder: "Je wachtwoord",
        username: "Gebruikersnaam",
        usernamePlaceholder: "Je gebruikersnaam",
        passwordMin: "Minimaal 8 tekens",
        confirmPassword: "Bevestig wachtwoord",
        confirmPlaceholder: "Herhaal je wachtwoord",
        noAccount: "Nog geen account?",
        haveAccount: "Heb je al een account?",
        passwordMismatch: "Wachtwoorden komen niet overeen",
        title: "Titel",
        channel: "Kanaal",
        views: "Weergaven",
        channelInitial: "K",
        thumbnail: "Plaatshouder voor videominiatuur",
        emailPlaceholder: "jij@voorbeeld.nl"
    },
    de: {
        titleLogin: "Anmelden - Mundiveo",
        titleSignup: "Registrieren - Mundiveo",
        search: "Suchen...",
        signin: "Anmelden",
        signup: "Registrieren",
        subscribers: "Abonnenten",
        subscriptions: "Abonnements",
        signinPrompt: "Melde dich an, um Kanälen zu folgen und ihre neuesten Videos hier zu sehen.",
        trending: "Trendvideos in deiner Region",
        recommended: "Empfohlene Videos basierend auf deinem Verlauf",
        newSubs: "Neu von deinen Abonnements",
        popular: "Weltweit beliebt",
        rights: "Alle Rechte vorbehalten.",
        gdpr: "Zum offiziellen DSGVO-Dokument gelangst du, indem du HIER klickst",
        loginSubtitle: "Willkommen zurück bei Mundiveo",
        signupSubtitle: "Erstelle dein Mundiveo-Konto",
        email: "E-Mail",
        password: "Passwort",
        passwordPlaceholder: "Dein Passwort",
        username: "Benutzername",
        usernamePlaceholder: "Dein Benutzername",
        passwordMin: "Mindestens 8 Zeichen",
        confirmPassword: "Passwort bestätigen",
        confirmPlaceholder: "Passwort wiederholen",
        noAccount: "Noch kein Konto?",
        haveAccount: "Du hast bereits ein Konto?",
        passwordMismatch: "Die Passwörter stimmen nicht überein",
        title: "Titel",
        channel: "Kanal",
        views: "Aufrufe",
        channelInitial: "K",
        thumbnail: "Platzhalter für Videovorschaubild",
        emailPlaceholder: "du@beispiel.de"
    },
    fr: {
        titleLogin: "Se connecter - Mundiveo",
        titleSignup: "S'inscrire - Mundiveo",
        search: "Rechercher...",
        signin: "Se connecter",
        signup: "S'inscrire",
        subscribers: "Abonnés",
        subscriptions: "Abonnements",
        signinPrompt: "Connectez-vous pour suivre des chaînes et voir leurs dernières vidéos ici.",
        trending: "Vidéos tendance dans votre région",
        recommended: "Vidéos recommandées selon votre historique",
        newSubs: "Nouveautés de vos abonnements",
        popular: "Populaire dans le monde",
        rights: "Tous droits réservés.",
        gdpr: "Accédez au document officiel du RGPD en cliquant ICI",
        loginSubtitle: "Bon retour sur Mundiveo",
        signupSubtitle: "Créez votre compte Mundiveo",
        email: "E-mail",
        password: "Mot de passe",
        passwordPlaceholder: "Votre mot de passe",
        username: "Nom d'utilisateur",
        usernamePlaceholder: "Votre nom d'utilisateur",
        passwordMin: "Au moins 8 caractères",
        confirmPassword: "Confirmer le mot de passe",
        confirmPlaceholder: "Répétez votre mot de passe",
        noAccount: "Pas encore de compte ?",
        haveAccount: "Vous avez déjà un compte ?",
        passwordMismatch: "Les mots de passe ne correspondent pas",
        title: "Titre",
        channel: "Chaîne",
        views: "Vues",
        channelInitial: "C",
        thumbnail: "Espace réservé pour la miniature de la vidéo",
        emailPlaceholder: "vous@exemple.fr"
    }
};

// Taal van de browser ophalen (bijv. "nl-NL" wordt "nl").
// Wordt die taal niet ondersteund, dan gebruiken we Engels.
const browserLang = navigator.language.slice(0, 2).toLowerCase();
const currentLang = translations[browserLang] ? browserLang : "en";
const t = translations[currentLang];

document.documentElement.lang = currentLang;

// Vervang de tekst van elk element met data-i18n
document.querySelectorAll("[data-i18n]").forEach(function (element) {
    element.textContent = t[element.dataset.i18n];
});

// Vervang het aria-label (voor schermlezers) van elk element met data-i18n-aria
document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
    element.setAttribute("aria-label", t[element.dataset.i18nAria]);
});

// Vervang de placeholder van elk element met data-i18n-placeholder
document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
    element.placeholder = t[element.dataset.i18nPlaceholder];
});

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
            confirmPassword.setCustomValidity(t.passwordMismatch);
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

