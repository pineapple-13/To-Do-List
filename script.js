const input =  document.getElementById("taskinput");
const add = document.getElementById("add");
const taskList = document.getElementById("task-list");

add.addEventListener("click", () =>{
    const taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    const del = document.createElement("button");

    checkbox.type = "checkbox";
    del.textContent = "×"
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(taskText));
    li.appendChild(label);
    li.appendChild(del);
    taskList.appendChild(li);

    input.value = ""; 
    
    checkbox.addEventListener("change", () => {
        li.classList.toggle("completed", checkbox.checked);
    })

    del.addEventListener("click", () =>{
        li.remove();
    })
});