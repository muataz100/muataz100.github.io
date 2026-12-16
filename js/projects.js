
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

        if (languageData && typeof languageData[field] === "string") {
            return languageData[field];
        }

        return "";
    }

    function renderProjects() {

        projectsContainer.replaceChildren();

        projectsContainer.dir =
            currentLanguage === "ar" ? "rtl" : "ltr";

        projects.forEach((project) => {

            const projectCard = document.createElement("article");

            projectCard.className = "project-card";
            projectCard.dataset.projectId = project.id || "";

            // Project Screenshot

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

            // Project Information

            const projectInfo = document.createElement("div");

            projectInfo.className = "project-info";

            const category = document.createElement("p");

            category.className = "project-category";
            category.textContent = getProjectText(project, "category");

            const title = document.createElement("h3");

            title.textContent = getProjectText(project, "title");

            const description = document.createElement("p");

            description.className = "project-description";
            description.textContent = getProjectText(project, "description");

            projectInfo.append(category, title, description);

            // Project Demo Video

            const videoPath = project.video || "";

            if (videoPath) {

                const video = document.createElement("video");

                video.className = "project-video";
                video.controls = true;
                video.preload = "metadata";
                video.src = videoPath;

                video.setAttribute(
                    "aria-label",
                    getProjectText(project, "title")
                );

                projectInfo.appendChild(video);

            }

            projectCard.appendChild(projectInfo);

            projectsContainer.appendChild(projectCard);

        });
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
