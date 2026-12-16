/* =========================================
   MUATAZ | Projects Management
   Power BI Portfolio Projects
   ========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    const projectsContainer = document.getElementById("projects-list");

    if (!projectsContainer) {
        return;
    }

    try {
        const response = await fetch("data/projects.json");

        if (!response.ok) {
            throw new Error("Unable to load projects data.");
        }

        const projects = await response.json();

        if (!Array.isArray(projects)) {
            throw new Error("Invalid projects data format.");
        }

        projectsContainer.replaceChildren();

        projects.forEach((project) => {

            const projectCard = document.createElement("article");
            projectCard.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.title || "";

            const description = document.createElement("p");
            description.textContent = project.description || "";

            projectCard.append(title, description);
            projectsContainer.appendChild(projectCard);

        });

    } catch (error) {
        console.error("Projects loading error:", error);
    }

});
