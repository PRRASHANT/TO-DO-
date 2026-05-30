document.addEventListener('DOMContentLoaded', () => {

    let todoInput = document.getElementById("todo-input");
    let addTaskButton = document.getElementById("add-task-btn");
    let todoList = document.getElementById("todo-list");

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Render saved tasks
    tasks.forEach(task => renderTask(task));

    addTaskButton.addEventListener('click', () => {

        const taskText = todoInput.value.trim();

        if (taskText === "") return;

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);

        renderTask(newTask);
        saveTasks();

        todoInput.value = "";

        console.log(tasks);
    });

    function renderTask(task) {
        const li = document.createElement("li");
        li.setAttribute("data-id",  task.id);
        li.innerHTML = `
        <span> ${task.text} </span>
        <button> delete </button>
        `;
        todoList.appendChild(li);
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

});