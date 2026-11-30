const storageKey = 'primera-agenda-data-v1';
const emptyData = { tasks: [], exercises: [], sessions: [] };

function readData() {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey));
    return { ...emptyData, ...(parsed || {}) };
  } catch {
    return { ...emptyData };
  }
}

let data = readData();
const taskList = document.querySelector('#task-list');
const exerciseList = document.querySelector('#exercise-list');
const taskSummary = document.querySelector('#task-summary');
const backupFeedback = document.querySelector('#backup-feedback');

function persist() {
  localStorage.setItem(storageKey, JSON.stringify(data));
}

function id() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function dateLabel(value) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return 'Sin fecha válida';
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date);
}

function renderTasks() {
  const tasks = [...data.tasks].sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  const pending = tasks.filter(task => !task.done).length;
  taskSummary.textContent = tasks.length ? `${pending} pendiente${pending === 1 ? '' : 's'} de ${tasks.length}.` : 'Aún no tienes nada apuntado.';
  taskList.innerHTML = tasks.length ? tasks.map(task => `
    <article class="task-item ${task.done ? 'is-done' : ''}">
      <input class="task-check" aria-label="Marcar ${task.title} como entregada" type="checkbox" data-action="toggle-task" data-id="${task.id}" ${task.done ? 'checked' : ''} />
      <div><span class="task-name">${task.title}</span><span class="task-kind">${task.kind}</span></div>
      <div><time class="task-date">${dateLabel(task.deadline)}</time><button class="remove" data-action="remove-task" data-id="${task.id}" type="button">Eliminar</button></div>
    </article>`).join('') : '<p class="empty-state">Añade tu primera entrega para verla aquí.</p>';
}

function renderExercises() {
  exerciseList.innerHTML = data.exercises.length ? data.exercises.map(exercise => `
    <article class="exercise-item">
      <div><h3>${exercise.name}</h3><p>${exercise.description}</p></div>
      <div class="exercise-actions"><button class="remove complete-exercise" data-action="complete-exercise" data-id="${exercise.id}" type="button">Hecho hoy</button><button class="remove" data-action="remove-exercise" data-id="${exercise.id}" type="button">Eliminar</button></div>
      <div class="exercise-details"><span>${exercise.sets} series</span><span>${exercise.reps} repeticiones</span><span>${exercise.rest} descanso</span></div>
    </article>`).join('') : '<p class="empty-state">Crea una rutina con el formulario. Tus ejercicios solo se guardarán en este navegador.</p>';
}

function render() { renderTasks(); renderExercises(); }

document.querySelector('#task-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  data.tasks.push({ id: id(), title: form.get('title').trim(), kind: form.get('kind'), deadline: form.get('deadline'), done: false });
  persist(); renderTasks(); event.currentTarget.reset();
});

document.querySelector('#exercise-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  data.exercises.push({ id: id(), name: form.get('name').trim(), description: form.get('description').trim(), sets: form.get('sets'), reps: form.get('reps').trim(), rest: form.get('rest').trim() });
  persist(); renderExercises(); event.currentTarget.reset();
});

document.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, id: itemId } = button.dataset;
  if (action === 'remove-task') data.tasks = data.tasks.filter(task => task.id !== itemId);
  if (action === 'toggle-task') data.tasks = data.tasks.map(task => task.id === itemId ? { ...task, done: !task.done } : task);
  if (action === 'remove-exercise') data.exercises = data.exercises.filter(exercise => exercise.id !== itemId);
  if (action === 'complete-exercise') {
    data.sessions.push({ id: id(), exerciseId: itemId, completedAt: new Date().toISOString() });
    backupFeedback.textContent = 'Sesión registrada solo en este navegador.';
  }
  persist(); render();
});

document.querySelector('#export-data').addEventListener('click', () => {
  const content = JSON.stringify({ exportedAt: new Date().toISOString(), ...data }, null, 2);
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
  link.download = `primera-agenda-${new Date().toISOString().slice(0, 10)}.json`;
  link.click(); URL.revokeObjectURL(link.href);
  backupFeedback.textContent = 'Copia descargada. Guárdala en un lugar privado.';
});

document.querySelector('#import-data').addEventListener('change', async event => {
  const [file] = event.target.files;
  if (!file) return;
  try {
    const incoming = JSON.parse(await file.text());
    if (!Array.isArray(incoming.tasks) || !Array.isArray(incoming.exercises) || !Array.isArray(incoming.sessions)) throw new Error();
    data = { tasks: incoming.tasks, exercises: incoming.exercises, sessions: incoming.sessions };
    persist(); render(); backupFeedback.textContent = 'Copia restaurada correctamente.';
  } catch {
    backupFeedback.textContent = 'No se pudo restaurar: el archivo no parece una copia válida de Primera-Agenda.';
  }
  event.target.value = '';
});

render();
