// Grab HTML elements using their IDs
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();

    // Prevent adding empty tasks
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item (li) element
    const li = document.createElement('li');
    li.textContent = taskText;

    // Create a delete button to put inside the list item
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';

    // Make the delete button remove the item when clicked
    deleteBtn.onclick = function() {
        taskList.removeChild(li);
    };

    // Attach the delete button to the list item, and the list item to the main list
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // Clear the input box for the next task
    taskInput.value = "";
}

// Trigger the function when the "Add Task" button is clicked
addBtn.addEventListener('click', addTask);

// Optional: Allow pressing the "Enter" key to add a task too
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});
