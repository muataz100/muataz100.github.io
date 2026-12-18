
document.addEventListener("DOMContentLoaded", () => {
    // Update copyright year
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Main navigation links
    const navigationLinks = document.querySelectorAll(
        '.main-nav a[href^="#"]'
    );

    // Get the sections linked to the navigation
    const navigationSections = Array.from(navigationLinks)
        .map((link) => {
            const targetId = link.getAttribute("href");
            const targetElement = document.querySelector(targetId);

            return targetElement
                ? { link, section: targetElement }
                : null;
        })
        .filter(Boolean);

    // Update the active navigation link
    const updateActiveNavigation = () => {
        if (!navigationSections.length) return;

        const activationPoint = window.innerHeight * 0.35;
        let activeItem = navigationSections[0];

        navigationSections.forEach((item) => {
            if (item.section.getBoundingClientRect().top <= activationPoint) {
                activeItem = item;
            }
        });

        // Keep the last section active at the bottom of the page
        const isAtPageBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 2;

        if (isAtPageBottom) {
            activeItem = navigationSections[navigationSections.length - 1];
        }

        navigationSections.forEach((item) => {
            const isActive = item === activeItem;

            item.link.classList.toggle("is-active", isActive);

            if (isActive) {
                item.link.setAttribute("aria-current", "location");
            } else {
                item.link.removeAttribute("aria-current");
            }
        });
    };

    // Smooth navigation when clicking a link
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

    // Track the active section while scrolling
    let scrollScheduled = false;

    const handleScroll = () => {
        if (scrollScheduled) return;

        scrollScheduled = true;

        window.requestAnimationFrame(() => {
            updateActiveNavigation();
            scrollScheduled = false;
        });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveNavigation);

    // Set the initial active link
    updateActiveNavigation();

    // =========================================
    // Dashboard Interactive 3D Tilt
    // =========================================

    const dashboard = document.querySelector(".hero-dashboard");
    const dashboardImage = dashboard
        ? dashboard.querySelector('img[src$="Dashboard2.png"]')
        : null;

    const reducedMotionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const finePointerAvailable = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    if (
        dashboard &&
        dashboardImage &&
        !dashboard.classList.contains("effects-disabled") &&
        !reducedMotionPreference.matches &&
        finePointerAvailable.matches
    ) {
        const maxTilt = 4;

        const resetDashboardTilt = () => {
            dashboardImage.style.setProperty(
                "--dashboard-rotate-x",
                "0deg"
            );

            dashboardImage.style.setProperty(
                "--dashboard-rotate-y",
                "0deg"
            );
        };

        const handleDashboardPointerMove = (event) => {
            if (
                dashboard.classList.contains("effects-disabled") ||
                reducedMotionPreference.matches
            ) {
                resetDashboardTilt();
                return;
            }

            const bounds = dashboard.getBoundingClientRect();

            const centerX = bounds.left + bounds.width / 2;
            const centerY = bounds.top + bounds.height / 2;

            const normalizedX = (event.clientX - centerX) /
                (bounds.width / 2);

            const normalizedY = (event.clientY - centerY) /
                (bounds.height / 2);

            const rotateY = normalizedX * maxTilt;
            const rotateX = normalizedY * -maxTilt;

            dashboardImage.style.setProperty(
                "--dashboard-rotate-x",
                `${rotateX.toFixed(2)}deg`
            );

            dashboardImage.style.setProperty(
                "--dashboard-rotate-y",
                `${rotateY.toFixed(2)}deg`
            );
        };

        dashboard.addEventListener(
            "pointermove",
            handleDashboardPointerMove,
            { passive: true }
        );

        dashboard.addEventListener(
            "pointerleave",
            resetDashboardTilt
        );

        // Keep the dashboard neutral if motion settings change
        reducedMotionPreference.addEventListener("change", (event) => {
            if (event.matches) {
                resetDashboardTilt();
            }
        });
    }

    document.documentElement.classList.add("js-enabled");
});
