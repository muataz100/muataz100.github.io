
document.addEventListener("DOMContentLoaded", () => {
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Measure the actual header height dynamically.
    const header = document.querySelector(".site-header");

    const updateHeaderHeight = () => {
        if (!header) return;

        const headerHeight = Math.ceil(
            header.getBoundingClientRect().height
        );

        document.documentElement.style.setProperty(
            "--header-height",
            `${headerHeight}px`
        );
    };

    if (header) {
        updateHeaderHeight();

        // Detect changes in header size.
        if ("ResizeObserver" in window) {
            const headerObserver = new ResizeObserver(() => {
                updateHeaderHeight();
            });

            headerObserver.observe(header);
        } else {
            window.addEventListener("resize", updateHeaderHeight);
        }

        // Recheck after language changes.
        document.addEventListener("languageChanged", updateHeaderHeight);
    }

    // Handle navigation links.
    const navigationLinks = document.querySelectorAll(
        '.main-nav a[href^="#"]'
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    navigationLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href").slice(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                event.preventDefault();

                updateHeaderHeight();

                targetElement.scrollIntoView({
                    behavior: prefersReducedMotion.matches ? "auto" : "smooth",
                    block: "start"
                });
            }
        });
    });

    document.documentElement.classList.add("js-enabled");
});
