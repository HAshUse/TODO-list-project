let add = document.querySelector("#button");
let input = document.querySelector("#input");
let list = document.querySelector("#list");
let first = document.querySelector(".first");
let p = document.querySelector("#p");
let all = document.querySelector("#all");
let active = document.querySelector("#active");
let completed = document.querySelector("#completed")
let clearCompleted = document.querySelector("#clear-btn")
let itemsLeft = document.querySelector("#count");


function updateCount() {
  let count =  tasks.filter(item => {
        let checkbox = item.querySelector('input[type="checkbox"]');
        return !checkbox.checked ;
    }).length

    itemsLeft.textContent = `${count} item${count !== 1 ? "s" : ""} left`;
}

let tasks = [];                                             //array empty

add.addEventListener("click", () => {                       //input event
    let value = input.value;
    if(value !== "") {
    let li = document.createElement("li");
    let div = document.createElement("div");
    div.setAttribute("id","left-side");

    let check = document.createElement("input")
    check.type="checkbox";
    let text = document.createElement("span");
    div.appendChild(check);
    div.appendChild(text);
    text.textContent = value;
        li.appendChild(div);

      let trash = document.createElement("button");
      trash.classList.add("trash");
    trash.textContent = "🗑";
    li.appendChild(trash);
    check.addEventListener("click",() => {                      //checkbox event
    
         if(check.checked){
            text.style.textDecoration = "line-through";

        }else {
            text.style.textDecoration = "none";
        }
        updateCount(); 
    });
    list.appendChild(li);

    if(p) {
    p.remove();
    }

        // console.log(tasks.push());                       //push li into tasks array
        tasks.push(li);
        all.click();

    trash.addEventListener("click", () => {                 //delete li event 
        li.remove();
        tasks = tasks.filter(task => task !== li);
        updateCount() ;
    });


    input.value = "";  
    }else {
        alert ("input is empty")
};
        updateCount(); 

});                                                         

all.addEventListener("click", () => {                       //all event
    first.innerHTML = "";
    // tasks.forEach(item => first.appendChild(item.cloneNode(true)));
    tasks.forEach(item => first.appendChild(item));
    updateCount() 
});

active.addEventListener("click", () => {                    //active event
    first.innerHTML = "";
    tasks.forEach(task => {
 let checkbox = task.querySelector('input[type="checkbox"]');
    if(!checkbox.checked) {
        // first.appendChild(task.cloneNode(true));
        first.appendChild(task);
    }
});
    updateCount() 
});


completed.addEventListener("click", () => {

    first.innerHTML = "";
    tasks.forEach(task => {
        let checkbox = task.querySelector('input[type="checkbox"]');
        if(checkbox.checked){
            // first.appendChild(task.cloneNode(true));
            first.appendChild(task);
        }
    });
    updateCount() 
});

 clearCompleted.addEventListener("click",() => {
    // first.innerHTML = "";
   tasks = tasks.filter(task => {
        let checkbox = task.querySelector('input[type="checkbox"]');
        if(checkbox.checked) {
            // tasks.appendChild(task);
            task.remove();
            return false;
        };
        return true;
    });
    updateCount() ;
}) ;