
/* =========================================
   MUATAZ | Projects Management
   Bilingual Power BI Portfolio
   ========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    const projectsContainer = document.getElementById("projects-list");

    if (!projectsContainer) {
        return;
    }

    let projects = [];

    let currentLanguage = "en";

    async function loadProjects() {

        try {

            const response = await fetch("data/projects.json");

            if (!response.ok) {
                throw new Error("Unable to load projects data.");
            }

            const data = await response.json();

            if (!data || !Array.isArray(data.projects)) {
                throw new Error("Invalid projects data format.");
            }

            projects = data.projects;

            renderProjects();

        } catch (error) {

            console.error("Projects loading error:", error);

            projectsContainer.replaceChildren();

        }
    }

    function getProjectText(project, field) {

        const languageData = project[currentLanguage];

        if (languageData && languageData[field]) {
            return languageData[field];
        }

        return project[field] || "";
    }

    function renderProjects() {

        projectsContainer.replaceChildren();

        projects.forEach((project) => {

            const projectCard = document.createElement("article");

            projectCard.className = "project-card";

            projectCard.dataset.projectId = project.id || "";

            const imagePath = project.image || "";

            if (imagePath) {

                const imageWrapper = document.createElement("div");

                imageWrapper.className = "project-image";

                const image = document.createElement("img");

                image.src = imagePath;

                image.alt = getProjectText(project, "title");

                image.loading = "lazy";

                image.addEventListener("error", () => {
                    imageWrapper.remove();
                });

                imageWrapper.appendChild(image);

                projectCard.appendChild(imageWrapper);

            }

            const category = document.createElement("p");

            category.className = "project-category";

            category.textContent = getProjectText(project, "category");

            const title = document.createElement("h3");

            title.textContent = getProjectText(project, "title");

            const description = document.createElement("p");

            description.className = "project-description";

            description.textContent = getProjectText(project, "description");

            projectCard.append(category, title, description);

            const videoPath = project.video || "";

            if (videoPath) {

                const video = document.createElement("video");

                video.className = "project-video";

                video.controls = true;

                video.preload = "metadata";

                video.src = videoPath;

                video.setAttribute("aria-label", title.textContent);

                projectCard.appendChild(video);

            }

            projectsContainer.appendChild(projectCard);

        });

        projectsContainer.dir =
            currentLanguage === "ar" ? "rtl" : "ltr";
    }

    document.addEventListener("languageChanged", (event) => {

        const language = event.detail?.language;

        if (language !== "en" && language !== "ar") {
            return;
        }

        currentLanguage = language;

        renderProjects();

    });

    await loadProjects();

});
