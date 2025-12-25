const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const themeBtn = document.getElementById("themeToggle");


let todos = JSON.parse(localStorage.getItem("todos")) || [];


function renderTodos() {
list.innerHTML = "";
todos.forEach((todo, index) => {
const li = document.createElement("li");
li.innerHTML = `${todo} <span onclick="removeTodo(${index})">❌</span>`;
list.appendChild(li);
});
localStorage.setItem("todos", JSON.stringify(todos));
}


form.addEventListener("submit", e => {
e.preventDefault();
if (input.value.trim() === "") return alert("Enter a task");
todos.push(input.value);
input.value = "";
renderTodos();
});


function removeTodo(index) {
todos.splice(index, 1);
renderTodos();
}


themeBtn.addEventListener("click", () => {
document.body.classList.toggle("dark");
});


renderTodos();