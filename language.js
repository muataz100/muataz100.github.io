/* =========================================
   MUATAZ | Language Management
   Arabic / English Language Support
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const languageButtons = document.querySelectorAll("[data-language]");

    languageButtons.forEach((button) => {
        button.addEventListener("click", () => {

            const selectedLanguage = button.dataset.language;

            if (selectedLanguage !== "en" && selectedLanguage !== "ar") {
                return;
            }

            document.documentElement.lang = selectedLanguage;
            document.documentElement.dir =
                selectedLanguage === "ar" ? "rtl" : "ltr";

            document.body.dataset.language = selectedLanguage;

            languageButtons.forEach((item) => {
                item.classList.toggle(
                    "active",
                    item.dataset.language === selectedLanguage
                );
            });

        });
    });

});
