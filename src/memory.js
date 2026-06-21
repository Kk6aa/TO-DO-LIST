export function loadData() {
        let myData = localStorage.getItem("data");
        let newItem = JSON.parse(myData);
        return newItem;
}