async function loadTasks() {
  const res = await fetch('/tasks');
  const data = await res.json();
  const list = document.getElementById('taskList');
  list.innerHTML = '';
  data.forEach(task => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="${task.done ? 'done' : ''}" onclick="toggleTask(${task.id})">${task.text}</span>
      <button onclick="deleteTask(${task.id})">❌</button>
    `;
    list.appendChild(li);
  });
}

document.getElementById('addBtn').addEventListener('click', async () => {
  const text = document.getElementById('taskInput').value.trim();
  if (!text) return;
  const res = await fetch('/add', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ text })
  });
  if (res.ok) {
    document.getElementById('taskInput').value = '';
    loadTasks();
  }
});

async function deleteTask(id) {
  await fetch(`/delete/${id}`, { method: 'DELETE' });
  loadTasks();
}

async function toggleTask(id) {
  await fetch(`/toggle/${id}`, { method: 'PUT' });
  loadTasks();
}

window.onload = loadTasks;
