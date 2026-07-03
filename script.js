let todos = [];

const todoInput = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");
const totalTodos = document.querySelector("#totalTodos");

function addTodo() {
    const todoText = todoInput.value.trim();

    if (todoText === "") {
        alert("Please Enter a Task");
        return;
    }

    todos.push(todoText);
    todoInput.value = "";
    renderTodo();
}

function renderTodo() {
    todoList.innerHTML = "";

    if (todos.length === 0) {
        todoList.innerHTML = `
            <div class="empty-status">No task yet.</div>
        `;
        totalTodos.textContent = "Total tasks: 0";
        return;
    }

    todos.forEach((todo, index) => {
        const todoItem = document.createElement("div");
        todoItem.className = "todo-item";

        todoItem.innerHTML = `
            <span>${todo}</span>
            <button class="delBtn">Delete</button>
        `;

        const delBtn = todoItem.querySelector(".delBtn");

        delBtn.addEventListener("click", function () {
            todos.splice(index, 1);
            renderTodo();
        });

        todoList.appendChild(todoItem);
    });

    totalTodos.textContent = `Total tasks: ${todos.length}`;
}

addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});
renderTodo();

