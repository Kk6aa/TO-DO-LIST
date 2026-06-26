import { projects, removetoDo, setComplete, addProject, addTodo, changeDesc, changeDueDate, changeNotes, changePriority, changeTitle } from "./data";

let selectedProject = null;
let editState = null;

const newTodoBtn = document.querySelector(".newtodo");
const projectModal = document.querySelector(".projectmodal")
const modal = document.querySelector(".modal");
const addTask = document.querySelector(".addtask");
const addProjectBtn = document.querySelector(".addnewproject");
const formAddProjectBtn = document.querySelector(".formaddproject");
const formTitle = document.getElementById("title");
const formDesc = document.getElementById("desc");
const formDueDate = document.getElementById("dueDate");
const formNotes = document.getElementById("notes");

export function renderApp() {
    if(selectedProject === null) {
        selectedProject = projects[0].getid();
    }
    renderTodos();
    renderProjects();
    newTodoBtn.addEventListener("click", () => {
        modal.classList.add("active");
    })

    addTask.addEventListener("click", () => {

            const checkedPriority = document.querySelector(`input[name="Priority"]:checked`);
            const priorityValue = checkedPriority ? checkedPriority.value : "Low";

        if(editState === null) {

            addTodo(selectedProject, formTitle.value, formDesc.value, priorityValue, formDueDate.value, formNotes.value)
            renderTodos();
            modal.classList.remove("active");
            editState = null;
        } else {
            changeTitle(editState, formTitle.value);
            changeDesc(editState, formDesc.value);
            changePriority(editState, priorityValue);
            changeDueDate(editState, formDueDate.value);
            changeNotes(editState, formNotes.value);
            renderTodos();
            modal.classList.remove("active");
            editState = null;
        }

    })

    addProjectBtn.addEventListener("click", () => {
        projectModal.classList.add("active");
    })
    formAddProjectBtn.addEventListener("click", () => {
        const formProjectTitle = document.getElementById("projecttitle").value;
        const formProjectDesc = document.getElementById("projectdesc").value;
        addProject(formProjectTitle, formProjectDesc);
        renderProjects();
        projectModal.classList.remove("active");

    })

};

export function renderTodos() {
    const completedDiv = document.querySelector(".completed");
    const inprogressDiv = document.querySelector(".inprogress");
    
    inprogressDiv.textContent = "";
    completedDiv.textContent = "";

    for(let i = 0; i < projects.length; i++){
        
        if(projects[i].getid() === selectedProject){

            for (let j = 0; j < projects[i].getToDo().length; j++){

                    const todoContainer = document.createElement("div");
                    todoContainer.classList.add("todocontainer");

                    const editBtn = document.createElement("button");
                    editBtn.classList.add("editbtn", "btn");
                    editBtn.dataset.editId = projects[i].getToDo()[j].getid();
                    editBtn.textContent = "Edit"
                    editBtn.addEventListener("click", () => {
                        editState = projects[i].getToDo()[j].getid();
                        formTitle.value = projects[i].getToDo()[j].getTitle();
                        formDesc.value = projects[i].getToDo()[j].getDesc();
                        formDueDate.value = projects[i].getToDo()[j].getDueDate();
                        const formpriority = projects[i].getToDo()[j].getPriority();
                        document.querySelector(`input[name="Priority"][value="${formpriority}"]`).checked = true;
                        formNotes.value = projects[i].getToDo()[j].getNotes();
                        modal.classList.add("active");
                        
                    })
                    todoContainer.appendChild(editBtn);

                    const completeCheck = document.createElement("input");
                    completeCheck.type = "checkbox"
                    completeCheck.classList.add("completecheck");
                    completeCheck.checked = projects[i].getToDo()[j].getcomplete();
                    completeCheck.dataset.completeId = projects[i].getToDo()[j].getid();
                    completeCheck.addEventListener("change", (e) => {
                        setComplete(projects[i].getToDo()[j].getid(), e.target.checked)
                        renderTodos();
                    })
                    

                    const removeBtn = document.createElement("button");
                    removeBtn.classList.add("removebtn", "btn")
                    removeBtn.textContent = "Remove Task";
                    removeBtn.dataset.todoId = projects[i].getToDo()[j].getid();
                    removeBtn.addEventListener("click", () => {
                        removetoDo(projects[i].getToDo()[j].getid())
                        renderTodos();
                    })
                    
                if(projects[i].getToDo()[j].getcomplete() === true) {

                    todoContainer.appendChild(removeBtn);
                    todoContainer.appendChild(completeCheck);

                    const todoTitle = document.createElement("h3");
                    todoTitle.classList.add("todotitle");
                    todoTitle.textContent = projects[i].getToDo()[j].getTitle();
                    todoContainer.appendChild(todoTitle);

                    const todoDesc = document.createElement("p");
                    todoDesc.classList.add("todoDesc");
                    todoDesc.textContent = projects[i].getToDo()[j].getDesc();
                    todoContainer.appendChild(todoDesc);

                    const todoDueDate = document.createElement("h4");
                    todoDueDate.classList.add("todoDueDate");
                    todoDueDate.textContent = projects[i].getToDo()[j].getDueDate();
                    todoContainer.appendChild(todoDueDate);
                    
                    const todoPriority = document.createElement("h4");
                    todoPriority.classList.add("todoPriority");
                    todoPriority.textContent = projects[i].getToDo()[j].getPriority();
                    todoContainer.appendChild(todoPriority);

                    const todoNotes = document.createElement("h4");
                    todoNotes.classList.add("todoNotes");
                    todoNotes.textContent = projects[i].getToDo()[j].getNotes();
                    todoContainer.appendChild(todoNotes);

                    completedDiv.appendChild(todoContainer);

                } else {

                    todoContainer.appendChild(removeBtn);
                    todoContainer.appendChild(completeCheck);
                    
                    const todoTitle = document.createElement("h3");
                    todoTitle.classList.add("todotitle");
                    todoTitle.textContent = projects[i].getToDo()[j].getTitle();
                    todoContainer.appendChild(todoTitle);

                    const todoDesc = document.createElement("p");
                    todoDesc.classList.add("todoDesc");
                    todoDesc.textContent = projects[i].getToDo()[j].getDesc();
                    todoContainer.appendChild(todoDesc);

                    const todoDueDate = document.createElement("h4");
                    todoDueDate.classList.add("todoDueDate");
                    todoDueDate.textContent = projects[i].getToDo()[j].getDueDate();
                    todoContainer.appendChild(todoDueDate);
                    
                    const todoPriority = document.createElement("h4");
                    todoPriority.classList.add("todoPriority");
                    todoPriority.textContent = projects[i].getToDo()[j].getPriority();
                    todoContainer.appendChild(todoPriority);

                    const todoNotes = document.createElement("h4");
                    todoNotes.classList.add("todoNotes");
                    todoNotes.textContent = projects[i].getToDo()[j].getNotes();
                    todoContainer.appendChild(todoNotes);

                    inprogressDiv.appendChild(todoContainer);

                }
            }
            return;
        }
    }

}

export function renderProjects() {
const projectsDiv = document.querySelector(".projects");
    projectsDiv.textContent = "";
    for (let i = 0; i < projects.length; i++){

        const projectTitle = document.createElement("h2");

        projectTitle.dataset.projectId = projects[i].getid();

        projectTitle.classList.add("projectTitle");
        projectTitle.textContent = projects[i].getTitle();

        projectTitle.addEventListener("click", (e) => {

            selectedProject = projectTitle.dataset.projectId;
            renderTodos();
            
        })

        projectsDiv.appendChild(projectTitle);

    }
}