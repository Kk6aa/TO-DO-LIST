import { projects } from "./data";

export function loadData() {
        let myData = localStorage.getItem("data");
        let newItem = JSON.parse(myData);
        return newItem;
}

function projectToPlainObject(project){
          return {
                title: project.getTitle(),
                desc: project.getDesc(),
                id: project.getid(),
                toDo: project.getToDo().map(todo => ({
                title: todo.getTitle(),
                desc: todo.getDesc(),
                dueDate: todo.getDueDate(),
                priority: todo.getPriority(),
                notes: todo.getNotes(),
                id: todo.getid(),
                complete: todo.getcomplete(),
                }))
}
}


export function saveData() {

        const plainProjects = projects.map(p => projectToPlainObject(p));
        localStorage.setItem("data", JSON.stringify(plainProjects));

}