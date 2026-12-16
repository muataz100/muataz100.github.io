
/* =========================================
   MUATAZ | Language Management
   Arabic / English Language Support
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const languageButtons = document.querySelectorAll("[data-language]");

    const supportedLanguages = ["en", "ar"];

    const translations = {};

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

                if (element.classList.contains("eyebrow")) {

                    element.hidden = translatedText.trim() === "";

                }

            }

        });
    }

    // Render Professional Experience

    function renderExperience(data) {

        const container = document.getElementById("experience-list");

        if (!container) return;

        const items = data.experience?.items;

        if (!Array.isArray(items)) return;

        const fragment = document.createDocumentFragment();

        items.forEach((item) => {

            const card = document.createElement("article");
            card.className = "experience-item";

            const company = document.createElement("h3");
            company.textContent = item.company || "";

            const position = document.createElement("p");
            position.textContent = item.position || "";

            const period = document.createElement("p");
            period.textContent = item.period || "";

            card.append(company, position, period);

            fragment.appendChild(card);

        });

        container.replaceChildren(fragment);
    }

    // Render Skills and Expertise

    function renderExpertise(data) {

        const container = document.getElementById("expertise-list");

        if (!container) return;

        const items = data.expertise?.items;

        if (!Array.isArray(items)) return;

        const fragment = document.createDocumentFragment();

        items.forEach((item) => {

            const card = document.createElement("article");
            card.className = "expertise-card";

            const name = document.createElement("h3");
            name.textContent = item.name || "";

            const description = document.createElement("p");
            description.textContent = item.description || "";

            card.append(name, description);

            fragment.appendChild(card);

        });

        container.replaceChildren(fragment);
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

        document.documentElement.lang = language;

        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        document.body.dataset.language = language;

        updateTextContent(data);

        renderExperience(data);

        renderExpertise(data);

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
