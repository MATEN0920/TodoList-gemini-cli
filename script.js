document.addEventListener('DOMContentLoaded', () => {
    const titleInput = document.getElementById('title');
    const descriptionInput = document.getElementById('description');
    const saveBtn = document.getElementById('saveBtn');
    const todoList = document.getElementById('todo-list');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    const renderTodos = () => {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="todo-item">
                    <span class="todo-title">${todo.title}</span>
                    <button class="delete-btn" data-index="${index}">Delete</button>
                </div>
                <div class="todo-description">${todo.description}</div>
            `;
            todoList.appendChild(li);
        });
    };

    saveBtn.addEventListener('click', () => {
        const title = titleInput.value;
        const description = descriptionInput.value;

        if (title.trim() === '') {
            alert('Please enter a title.');
            return;
        }

        todos.push({ title, description });
        saveTodos();
        renderTodos();

        titleInput.value = '';
        descriptionInput.value = '';
    });

    todoList.addEventListener('click', (e) => {
        // Handle delete button click
        if (e.target.classList.contains('delete-btn')) {
            const index = e.target.getAttribute('data-index');
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        }

        // Handle title click to show/hide description
        if (e.target.classList.contains('todo-title')) {
            const description = e.target.parentElement.nextElementSibling;
            description.classList.toggle('show');
        }
    });

    renderTodos();
});
