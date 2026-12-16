
/* =========================================
   MUATAZ | Main JavaScript
   General Website Functions
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. Update Copyright Year
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 2. Smooth Navigation
    const navigationLinks = document.querySelectorAll(
        '.main-nav a[href^="#"]'
    );

    navigationLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // 3. Current Year and General Initialization
    document.documentElement.classList.add("js-enabled");

});
