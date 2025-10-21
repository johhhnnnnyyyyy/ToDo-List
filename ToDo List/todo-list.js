let tasks = JSON.parse(localStorage.getItem('tasksArray')) || [];
let nextId = 1;

//the below block is very important understand its use
if (tasks.length > 0) {
  let maxId = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id > maxId) {
      maxId = tasks[i].id;
    }
  }
  nextId = maxId + 1;
}

function saveTasks() {
  localStorage.setItem('tasksArray', JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.querySelector('.task-list');
  const filterButtons = document.querySelector('.filter-button');
  
  if (tasks.length === 0) {
    taskList.innerHTML = '<p class="text1">Procrastination level: expert</p><p class="text2">Time to add a task and shake things up!</p>';
    filterButtons.style.display = 'none';
    return;
  }
  
  filterButtons.style.display = 'flex';
  
  let html = '';
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const completedClass = task.completed ? 'completed' : '';
    const checked = task.completed ? 'checked' : '';
    
    html += `
      <div class="task-item ${completedClass}" onclick="markComplete(${task.id})">
        <input type="checkbox" class="task-checkbox" ${checked}>
        <span class="task-text">${task.text}</span>
        <button class="delete-btn" onclick="event.stopPropagation(); deleteTask(${task.id})"><span class="material-symbols-outlined">delete</span></button>
      </div>
    `;
  }
  
  taskList.innerHTML = html;
}

function addTask() {
  const taskInput = document.querySelector('.new-task');
  if (taskInput.value.trim() === '') return;
  
  const newTask = {
    id: nextId++,
    text: taskInput.value,
    completed: false
  };
  
  tasks.push(newTask);
  taskInput.value = '';
  saveTasks();
  renderTasks();
}

function markComplete(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].completed = !tasks[i].completed;
      saveTasks();
      renderTasks();
      break;
    }
  }
}

function deleteTask(id) {
  const newTasks = [];
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      newTasks.push(tasks[i]);
    }
  }
  tasks = newTasks;
  saveTasks();
  renderTasks();
  

  if (tasks.length === 0) {
    document.querySelector('.filter-button').style.display = 'none';
  }
}

function enterKey(event) {
  if (event.key === 'Enter') {
    addTask();
  }
}

function showAllTasks() {
  renderTasks();
}

function showActiveTasks() {
  const taskList = document.querySelector('.task-list');
  const activeTasks = [];
  
  for (let i = 0; i < tasks.length; i++) {
    if (!tasks[i].completed) {
      activeTasks.push(tasks[i]);
    }
  }
  
  if (activeTasks.length === 0) {
    taskList.innerHTML = '<p class="text2">Yoooo...less gooo!!!</p>';
    return;
  }
  
  let html = '';
  for (let i = 0; i < activeTasks.length; i++) {
    const task = activeTasks[i];
    html += `
      <div class="task-item" onclick="markComplete(${task.id})">
        <input type="checkbox" class="task-checkbox">
        <span class="task-text">${task.text}</span>
        <button class="delete-btn" onclick="event.stopPropagation(); deleteTask(${task.id})"><span class="material-symbols-outlined">delete</span></button>
      </div>
    `;
  }
  
  taskList.innerHTML = html;
}

function showCompletedTasks() {
  const taskList = document.querySelector('.task-list');
  const completedTasks = [];
  
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      completedTasks.push(tasks[i]);
    }
  }
  
  if (completedTasks.length === 0) {
    taskList.innerHTML = '<p class="text2">You\'re gonna drink some water..hahaha</p>';
    return;
  }
  
  let html = '';
  for (let i = 0; i < completedTasks.length; i++) {
    const task = completedTasks[i];
    html += `
      <div class="task-item completed" onclick="markComplete(${task.id})">
        <input type="checkbox" class="task-checkbox" checked>
        <span class="task-text">${task.text}</span>
        <button class="delete-btn" onclick="event.stopPropagation(); deleteTask(${task.id})"><span class="material-symbols-outlined">delete</span></button>
      </div>
    `;
  }
  
  taskList.innerHTML = html;
}


renderTasks();