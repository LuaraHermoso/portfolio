function createBadge(skill) {
  const p = document.createElement("p");
  p.className = "badge bg-secondary";
  p.textContent = skill;
  return p;
}

function createProjectCard(project) {
  const col = document.createElement("div");
  col.className = "col-md-4";

  col.innerHTML = `
    <div class="card">
      <img src="${project.image}" class="card-img-top" alt="${project.imageAlt}">
      <div class="card-body">
        <h5 class="card-title">${project.title}</h5>
        <p class="card-text">${project.summary}</p>
        <button type="button" class="btn btn-link"
                data-bs-toggle="modal"
                data-bs-target="#${project.id}">Veja o projeto</button>
      </div>
    </div>`;

  return col;
}

function createProjectModal(project) {
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.id = project.id;
  modal.tabIndex = -1;

  const paragraphs = project.paragraphs
    .map((text) => `<p>${text}</p>`)
    .join("\n                    ");

  const footerLinks = [
    project.liveUrl
      ? `<a href="${project.liveUrl}">Ver projeto ao vivo</a>`
      : "",
    project.codeUrl
      ? `<a href="${project.codeUrl}">Ver código do projeto</a>`
      : "",
  ]
    .filter(Boolean)
    .join("\n                    ");

  modal.innerHTML = `
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">${project.title}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          ${paragraphs}
          <img src="${project.image}" class="img-fluid w-100"
               alt="Imagem representativa do projeto">
        </div>
        <div class="modal-footer">
          ${footerLinks}
        </div>
      </div>
    </div>`;

  return modal;
}

function renderSkills(container, skillList) {
  skillList.forEach((skill) => container.appendChild(createBadge(skill)));
}

function renderProjects(cardContainer, modalContainer, projectList) {
  projectList.forEach((project) => {
    cardContainer.appendChild(createProjectCard(project));
    modalContainer.appendChild(createProjectModal(project));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const skillsContainer = document.getElementById("skills-container");
  const projectCards = document.getElementById("project-cards");
  const modalsContainer = document.getElementById("modals-container");

  renderSkills(skillsContainer, skills);
  renderProjects(projectCards, modalsContainer, projects);
});
