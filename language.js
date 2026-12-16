
/* =========================================
   MUATAZ | Language Management
   Arabic / English Language Support
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const languageButtons = document.querySelectorAll("[data-language]");

    const supportedLanguages = ["en", "ar"];

    const translations = {};

    let currentLanguage = "en";

    async function loadTranslations(language) {

        if (!supportedLanguages.includes(language)) {
            language = "en";
        }

        try {

            if (!translations[language]) {

                const response = await fetch(
                    `data/content-${language}.json`
                );

                if (!response.ok) {
                    throw new Error(
                        `Failed to load ${language} translations.`
                    );
                }

                translations[language] = await response.json();
            }

            return translations[language];

        } catch (error) {

            console.error("Language loading error:", error);

            return null;
        }
    }

    function getTranslation(data, key) {

        return key.split(".").reduce((value, part) => {

            return value && value[part] !== undefined
                ? value[part]
                : undefined;

        }, data);
    }

    function updateTextContent(data) {

        document.querySelectorAll("[data-i18n]").forEach((element) => {

            const key = element.dataset.i18n;

            const translatedText = getTranslation(data, key);

            if (typeof translatedText === "string") {

                element.textContent = translatedText;

            }

        });
    }

    function updateLanguageButtons(language) {

        languageButtons.forEach((button) => {

            const isActive = button.dataset.language === language;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                isActive ? "true" : "false"
            );

        });
    }

    async function setLanguage(language) {

        if (!supportedLanguages.includes(language)) {
            return;
        }

        const data = await loadTranslations(language);

        if (!data) {
            return;
        }

        currentLanguage = language;

        document.documentElement.lang = language;

        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        document.body.dataset.language = language;

        updateTextContent(data);

        updateLanguageButtons(language);

        document.dispatchEvent(
            new CustomEvent("languageChanged", {
                detail: {
                    language: language,
                    translations: data
                }
            })
        );

        try {
            localStorage.setItem("muataz-language", language);
        } catch (error) {
            console.warn("Language preference could not be saved.");
        }
    }

    languageButtons.forEach((button) => {

        button.addEventListener("click", () => {

            setLanguage(button.dataset.language);

        });

    });

    let savedLanguage = "en";

    try {

        const storedLanguage = localStorage.getItem("muataz-language");

        if (supportedLanguages.includes(storedLanguage)) {
            savedLanguage = storedLanguage;
        }

    } catch (error) {
        console.warn("Saved language preference could not be read.");
    }

    setLanguage(savedLanguage);

});
