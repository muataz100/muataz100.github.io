/* =========================================
   MUATAZ | Contact Management
   Contact Information
   ========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    const contactContainer = document.getElementById("contact-details");

    if (!contactContainer) {
        return;
    }

    try {
        const response = await fetch("data/settings.json");

        if (!response.ok) {
            throw new Error("Unable to load contact information.");
        }

        const settings = await response.json();
        const contact = settings.contact;

        if (!contact) {
            return;
        }

        contactContainer.replaceChildren();

        const contactItems = [
            { label: "Email", value: contact.email },
            { label: "Phone", value: contact.phone },
            { label: "WhatsApp", value: contact.whatsapp },
            { label: "Location", value: contact.location }
        ];

        contactItems.forEach((item) => {

            if (!item.value) {
                return;
            }

            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = `${item.label}: `;
            paragraph.append(strong, document.createTextNode(item.value));

            contactContainer.appendChild(paragraph);

        });

    } catch (error) {
        console.error("Contact loading error:", error);
    }

});
