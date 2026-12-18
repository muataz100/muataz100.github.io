
/* =========================================
   MUATAZ | Contact Management
   Bilingual Contact Information
   Static Contact Icons
   ========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    const contactContainer = document.getElementById("contact-details");

    if (!contactContainer) {
        return;
    }

    let contact = null;

    let currentLanguage = "en";

    const contactLabels = {
        en: {
            email: "Email",
            phone: "Phone",
            whatsapp: "WhatsApp",
            location: "Location"
        },
        ar: {
            email: "البريد الإلكتروني",
            phone: "الهاتف",
            whatsapp: "واتساب",
            location: "الموقع"
        }
    };

    const contactIcons = {
        email: "assets/icons/email.png",
        phone: "assets/icons/phone.png",
        whatsapp: "assets/icons/whatsapp.png",
        location: "assets/icons/location.png"
    };

    function createContactItem(type, value) {

        const item = document.createElement("div");

        item.className = `contact-item contact-item-${type}`;

        /* Contact Icon */

        const icon = document.createElement("img");

        icon.className = "contact-icon";

        icon.src = contactIcons[type];

        icon.alt = contactLabels[currentLanguage][type];

        icon.setAttribute("aria-hidden", "true");

        icon.draggable = false;

        /* Contact Text */

        const textContent = document.createElement("div");

        textContent.className = "contact-item-content";

        const heading = document.createElement("h3");

        heading.textContent = contactLabels[currentLanguage][type];

        const content = document.createElement("p");

        if (type === "email") {

            const link = document.createElement("a");

            link.href = `mailto:${value}`;

            link.textContent = value;

            link.dir = "ltr";

            content.appendChild(link);

        } else if (type === "phone") {

            const link = document.createElement("a");

            link.href = `tel:${value.replace(/[^\d+]/g, "")}`;

            link.textContent = value;

            link.dir = "ltr";

            content.appendChild(link);

        } else if (type === "whatsapp") {

            const link = document.createElement("a");

            const whatsappNumber = value.replace(/\D/g, "");

            link.href = `https://wa.me/${whatsappNumber}`;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.textContent = value;

            link.dir = "ltr";

            content.appendChild(link);

        } else {

            content.textContent = value;

            content.dir = currentLanguage === "ar" ? "rtl" : "ltr";

        }

        textContent.append(heading, content);

        item.append(icon, textContent);

        return item;
    }

    function renderContact() {

        if (!contact) {
            return;
        }

        contactContainer.replaceChildren();

        const contactTypes = [
            "email",
            "phone",
            "whatsapp",
            "location"
        ];

        contactTypes.forEach((type) => {

            const value = contact[type];

            if (!value) {
                return;
            }

            const item = createContactItem(type, value);

            contactContainer.appendChild(item);

        });

        contactContainer.dir =
            currentLanguage === "ar" ? "rtl" : "ltr";
    }

    async function loadContact() {

        try {

            const response = await fetch("data/settings.json");

            if (!response.ok) {
                throw new Error("Unable to load contact information.");
            }

            const settings = await response.json();

            if (!settings.contact) {
                throw new Error("Contact information is missing.");
            }

            contact = settings.contact;

            renderContact();

        } catch (error) {

            console.error("Contact loading error:", error);

            contactContainer.replaceChildren();

        }
    }

    document.addEventListener("languageChanged", (event) => {

        const language = event.detail?.language;

        if (language !== "en" && language !== "ar") {
            return;
        }

        currentLanguage = language;

        renderContact();

    });

    await loadContact();

});
