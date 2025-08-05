let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("#todo");
let taskCount = document.querySelector("#task-count");

function updateTaskCount() {
  const tasks = ul.querySelectorAll("li").length;
  taskCount.textContent = `Total Tasks: ${tasks}`;
}

btn.addEventListener("click", function () {
  if (inp.value.trim() === "") return;

  let item = document.createElement("li");

  
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.classList.add("todo-checkbox");

  
  let span = document.createElement("span");
  span.innerText = inp.value;

  
  let delbtn = document.createElement("button");
  delbtn.innerText = "Delete";
  delbtn.classList.add("delete");

  
  let content = document.createElement("div");
  content.classList.add("todo-content");
  content.appendChild(checkbox);
  content.appendChild(span);

  item.appendChild(content);
  item.appendChild(delbtn);
  ul.appendChild(item);

  inp.value = "";
  updateTaskCount();
});


ul.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete")) {
    event.target.parentElement.remove();
    updateTaskCount();
  } else if (event.target.classList.contains("todo-checkbox")) {
    let span = event.target.nextElementSibling;
    span.classList.toggle("completed");
  }
});
