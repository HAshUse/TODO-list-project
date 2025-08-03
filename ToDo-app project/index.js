let add = document.querySelector("#button");
let list = document.querySelector("#list");
let container = document.querySelector(".show-input");
let p = document.querySelector("#p");
let all = document.querySelector("#all");
let active = document.querySelector("#active");
let completed = document.querySelector("#completed");
let clearCompleted = document.querySelector("#clear-btn");
let itemsLeft = document.querySelector("#count");
let inputElement = document.querySelector("#input")

const lists = [];

// function to add into array
function addInput() {
    let input = document.querySelector("#input").value;

    if (input === "") {
        alert("please enter something");
        return;
    }
    // object creation 
    const object = {
        id: Date.now(),
        text: input,
        status: false
    }
    // push object into array
    lists.push(object);

    inputElement.value = "";

    addTask(lists);
}

// function add/show the task on the div
function addTask(taskArray) {
    // container.innerHTML = "";
    list.innerHTML = "";

    let count = lists.filter(task => task.status === false).length;
    itemsLeft.textContent = `${count} item${count !== 1 ? "s" : ""} left`;

    if (taskArray.length === 0) {
        container.innerHTML = "<p>Your to do list is emtpy</p>";

    } else {
        taskArray.forEach((task) => {
            let li = document.createElement("li");
            let div = document.createElement("div");
            let span = document.createElement("span");
            let checkBox = document.createElement("input");
            let deleteTask = document.createElement("button");
            deleteTask.classList.add("trash");
            deleteTask.textContent = "🗑";

            deleteTask.addEventListener("click", () => {
                deleteTaskById(task.id);
            })

            checkBox.type = "checkbox";
            checkBox.setAttribute("data-id", task.id);
            if (task.status) {
                span.classList.add("completed");
                checkBox.checked = true;    //task status if its checked
            }

            checkBox.addEventListener("change", (e) => {
                const taskId = Number(e.target.getAttribute("data-id"));
                ToggleTaskCompletion(taskId);
                addTask(lists);

            });
            span.textContent = task.text;
            div.setAttribute("class", "left-side");
            div.append(checkBox);
            div.append(span);
            li.append(div);
            li.append(deleteTask);
            list.append(li);

            if (p) {
                p.remove();
            }
        });
    };
};

// task completed or not 
function ToggleTaskCompletion(taskId) {
    for (let task of lists) {
        if (task.id === taskId) {
            task.status = !task.status;     //
            break;
        }
    }
}

// delete button functionality
function deleteTaskById(id) {
    const index = lists.findIndex(task => task.id === id);  //get the index of the task to delete
    if (index !== -1) {
        lists.splice(index, 1);
    }
    addTask(lists);
}

all.addEventListener("click", () => {
    addTask(lists);
})
active.addEventListener("click", () => {
    let activeTask = lists.filter(task => task.status === false)
    addTask(activeTask);
})
completed.addEventListener("click", () => {
    let taskCompleted = lists.filter(task => task.status === true)
    addTask(taskCompleted);
})
clearCompleted.addEventListener("click", () => {
    let incomplete = lists.filter(task => task.status === false);
    lists.length = 0;    //clear the original array
    lists.push(...incomplete);
    addTask(lists);     //re-render the list
})


add.addEventListener("click", addInput);