const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("mundiveo-theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    localStorage.setItem(
        "mundiveo-theme",
        isLight ? "light" : "dark"
    );

});

let fontSize = 16;

const sizeUp = document.getElementById("sizeUp");
const sizeDown = document.getElementById("sizeDown");

sizeUp.addEventListener("click", function () {

    fontSize = Math.min(fontSize + 1, 24);

    document.body.style.fontSize = fontSize + "px";

});

sizeDown.addEventListener("click", function () {

    fontSize = Math.max(fontSize - 1, 12);

    document.body.style.fontSize = fontSize + "px";

});

const languageSelect = document.getElementById("language");

languageSelect.addEventListener("change", function () {

    document.documentElement.lang = this.value;

    console.log("Selected language:", this.value);

});
