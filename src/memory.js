import { projects } from "./data";

export function loadData() {
        let myData = localStorage.getItem("data");
        let newItem = JSON.parse(myData);
        return newItem;
}


export function saveData() {
        localStorage.setItem("data", JSON.stringify(projects));
}