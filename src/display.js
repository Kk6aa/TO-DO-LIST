const checkBox = document.getElementById("setcomplete");


export function addToDoToProject() {
    newToDo.addEventListener("click", () => {
        // fetch the task form values and then call createToDo function and then add it to the rodo array
        createToDo()
    })
}

export function setComplete() {
    if(checkBox.checked) {
        
    }
}