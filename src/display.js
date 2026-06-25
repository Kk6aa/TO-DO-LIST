import { projects, removetoDo, setComplete, addProject, addTodo, changeDesc, changeDueDate, changeNotes, changePriority, changeTitle } from "./data";

export function renderApp() {

    const projectsDiv = document.querySelector(".projects");
    projectsDiv.textContent = "";
    for (let i = 0; i < projects.length; i++){
        const projectTitle = document.createElement("h2");
        projectTitle.classList.add("projectTitle");
        projectTitle.textContent = projects[i].getTitle();
        projectsDiv.appendChild(projectTitle);
    }

};