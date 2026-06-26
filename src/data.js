import { loadData, saveData } from "./memory";
export let projects = [];

 export function createToDo(title, desc, dueDate, priority, notes, id = crypto.randomUUID()) {

    let complete = false;
    const getTitle = () => title;
    const getDesc = () => desc;
    const getDueDate = () => dueDate;
    const getPriority = () => priority;
    const getNotes = () => notes;
    const getid = () => id;
    const getcomplete = () => complete;
    const setComplete = (value) => {complete = value};
    const setPriority = (value) => priority = value;
    const setTitle = (value) => title = value;
    const setDesc = (value) => desc = value;
    const setDueDate = (value) => dueDate = value;
    const setNotes = (value) => notes = value;

    return{getTitle, getDesc, getDueDate, getPriority, getNotes, getid, getcomplete, setComplete, setPriority, setTitle, setDesc, setDueDate, setNotes};

}



export function createProject(title, desc, toDo = [], id = crypto.randomUUID()) {


    const getToDo = () => toDo;
    const getTitle = () => title;
    const getDesc = () => desc;
    const getid = () => id;

    return {getToDo, getTitle, getDesc, getid};
}

export function createDefaultProject() {

    const storedData = loadData();

    if(storedData) {
        for(let i = 0; i < storedData.length; i++){
          let toDoArray = []
          for( let j = 0; j < storedData[i].toDo.length; j++){
            let newToDo = createToDo(storedData[i].toDo[j].title, storedData[i].toDo[j].desc, storedData[i].toDo[j].dueDate, storedData[i].toDo[j].priority, storedData[i].toDo[j].notes, storedData[i].toDo[j].id);
            toDoArray.push(newToDo);
          }
          let projectData = createProject(storedData[i].title, storedData[i].desc, toDoArray, storedData[i].id);
          projects.push(projectData);
        }
        return;
    }

    else {

        const todayProject = createProject("Today", "This is a daily project");
        projects.push(todayProject);

        const upcomingProject = createProject("Upcoming", "This is an Upcoming project");
        projects.push(upcomingProject);

        const studyProject = createProject("Study", "This is a study project");
        projects.push(studyProject);
        
        const workProject = createProject("work", "This is a work project");
        projects.push(workProject);

        return;
    }

}

export function addTodo(projectId, title, desc, priority, dueDate, notes, id) {

    const newTodo = createToDo(title, desc, dueDate, priority, notes, id);
    for ( let i = 0; i < projects.length; i++) {
        if(projects[i].getid() === projectId){
            projects[i].getToDo().push(newTodo);
            saveData();
            return;
        }
    }

}

export function addProject(title, desc, todo, id) {
    const newProject = createProject(title, desc, todo, id);
    projects.push(newProject);
    saveData();
}

function findToDoById(id) {

    for (let i = 0; i < projects.length; i++){
        for ( let j = 0; j < projects[i].getToDo().length; j++) {
            if(projects[i].getToDo()[j].getid() === id) {
                return projects[i].getToDo()[j];
            }
        }
    }

}

export function setComplete(id, value) {

    const foundToDo = findToDoById(id);
    foundToDo.setComplete(value);
    saveData();

}

export function removetoDo(id) {

    for ( let i = 0; i < projects.length; i++){
        let foundToDoArray = projects[i].getToDo();
        const indexToDelete = foundToDoArray.findIndex(index => index.getid() === id);
        if(indexToDelete === -1) continue;
        foundToDoArray.splice(indexToDelete, 1);
        saveData();
        return;
    }

}

export function changePriority(id, newPriority) {
    const foundToDo = findToDoById(id);
    foundToDo.setPriority(newPriority);
    saveData();
}

export function changeTitle(id, newTitle){
    const foundToDo = findToDoById(id);
    foundToDo.setTitle(newTitle);
    saveData();
}

export function changeDesc(id, newDesc){
    const foundToDo = findToDoById(id);
    foundToDo.setDesc(newDesc);
    saveData();
}

export function changeDueDate(id, newDueDate){
    const foundToDo = findToDoById(id);
    foundToDo.setDueDate(newDueDate);
    saveData();
}

export function changeNotes(id, newNote){
    const foundToDo = findToDoById(id);
    foundToDo.setNotes(newNote);
    saveData();
}