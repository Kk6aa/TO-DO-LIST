import { loadData } from "./memory";
export let projects = [];

 export function createToDo(title, desc, dueDate, priority, notes, id = crypto.randomUUID()) {

    const getTitle = () => title;
    const getDesc = () => desc;
    const getDueDate = () => dueDate;
    const getPriority = () => priority;
    const getNotes = () => notes;
    const getid = () => id;

    return{getTitle, getDesc, getDueDate, getPriority, getNotes, getid};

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

