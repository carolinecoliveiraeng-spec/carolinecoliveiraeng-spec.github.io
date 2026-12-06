
let currentLanguage = "en";

function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "pt" : "en";

    document.querySelectorAll("[data-en]").forEach(element => {
        element.textContent = element.dataset[currentLanguage];
    });

    document.documentElement.lang = currentLanguage;

    document.getElementById("languageButton").textContent =
        currentLanguage === "en" ? "PT" : "EN";
}
