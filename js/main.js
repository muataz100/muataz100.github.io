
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
    // Dashboard Effects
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

    if (dashboard && dashboardImage) {

        // =====================================
        // Ambient Particles
        // =====================================

        if (!dashboard.querySelector(".dashboard-particles")) {

            // Add particle animation styles once
            if (!document.getElementById("dashboard-particles-styles")) {
                const particleStyles = document.createElement("style");

                particleStyles.id = "dashboard-particles-styles";

                particleStyles.textContent = `
                    .dashboard-particles {
                        position: absolute;
                        inset: 4%;
                        z-index: 3;
                        pointer-events: none;
                        overflow: visible;
                    }

                    .dashboard-particles span {
                        position: absolute;
                        display: block;
                        width: 4px;
                        height: 4px;
                        border-radius: 50%;
                        background: #e4c783;
                        box-shadow:
                            0 0 6px rgba(228, 199, 131, 0.85),
                            0 0 12px rgba(196, 166, 106, 0.45);
                        opacity: 0;
                        animation: dashboardParticleFloat 6s ease-in-out infinite;
                    }

                    .dashboard-particles span:nth-child(1) {
                        left: 12%;
                        top: 28%;
                        animation-delay: 0s;
                    }

                    .dashboard-particles span:nth-child(2) {
                        left: 83%;
                        top: 22%;
                        animation-delay: 1.2s;
                        animation-duration: 7s;
                    }

                    .dashboard-particles span:nth-child(3) {
                        left: 22%;
                        top: 76%;
                        animation-delay: 2.4s;
                        animation-duration: 6.5s;
                    }

                    .dashboard-particles span:nth-child(4) {
                        left: 75%;
                        top: 68%;
                        animation-delay: 0.8s;
                        animation-duration: 7.5s;
                    }

                    .dashboard-particles span:nth-child(5) {
                        left: 48%;
                        top: 12%;
                        animation-delay: 3s;
                        animation-duration: 8s;
                    }

                    .dashboard-particles span:nth-child(6) {
                        left: 91%;
                        top: 48%;
                        animation-delay: 1.8s;
                        animation-duration: 6.8s;
                    }

                    .dashboard-particles span:nth-child(7) {
                        left: 7%;
                        top: 55%;
                        animation-delay: 3.6s;
                        animation-duration: 7.2s;
                    }

                    @keyframes dashboardParticleFloat {
                        0% {
                            opacity: 0;
                            transform: translate3d(0, 8px, 0) scale(0.65);
                        }

                        25% {
                            opacity: 0.65;
                        }

                        65% {
                            opacity: 0.45;
                            transform: translate3d(8px, -12px, 0) scale(1);
                        }

                        100% {
                            opacity: 0;
                            transform: translate3d(14px, -22px, 0) scale(0.6);
                        }
                    }

                    .hero-dashboard.effects-disabled .dashboard-particles {
                        display: none;
                    }

                    @media (max-width: 600px) {
                        .dashboard-particles span:nth-child(n+6) {
                            display: none;
                        }
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .dashboard-particles {
                            display: none !important;
                        }
                    }
                `;

                document.head.appendChild(particleStyles);
            }

            // Create the particle layer
            const particlesContainer = document.createElement("div");

            particlesContainer.className = "dashboard-particles";
            particlesContainer.setAttribute("aria-hidden", "true");

            // Create seven subtle golden particles
            for (let i = 0; i < 7; i++) {
                const particle = document.createElement("span");
                particlesContainer.appendChild(particle);
            }

            dashboard.appendChild(particlesContainer);
        }

        // =====================================
        // Interactive 3D Tilt
        // =====================================

        if (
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

                const normalizedX =
                    (event.clientX - centerX) / (bounds.width / 2);

                const normalizedY =
                    (event.clientY - centerY) / (bounds.height / 2);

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

            // Reset tilt if reduced motion is enabled
            reducedMotionPreference.addEventListener("change", (event) => {
                if (event.matches) {
                    resetDashboardTilt();
                }
            });
        }
    }

    document.documentElement.classList.add("js-enabled");
});
