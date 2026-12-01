// 1. LÓGICA DEL TEST DE DEPENDENCIA
document.getElementById('quiz-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const q1 = parseInt(document.querySelector('input[name="q1"]:checked').value);
    const q2 = parseInt(document.querySelector('input[name="q2"]:checked').value);
    const q3 = parseInt(document.querySelector('input[name="q3"]:checked').value);
    const q4 = parseInt(document.querySelector('input[name="q4"]:checked').value);

    const total = q1 + q2 + q3 + q4;
    const resultBox = document.getElementById('quiz-result');
    resultBox.classList.remove('hidden');

    let title = '';
    let advice = '';
    let color = '';

    if (total <= 6) {
        title = '🟢 Nivel Bajo: Tienes el control';
        advice = 'Usas tu propio criterio como base principal. Sigue fortaleciendo tu lectura crítica y reserva la IA solo para tareas repetitivas o verificación final.';
        color = '#16a34a';
    } else if (total <= 9) {
        title = '🟡 Nivel Moderado: Zona de costumbre';
        advice = 'Estás empezando a delegar procesos mentales importantes. Esta semana, aplica la "Regla de los 20 Minutos" antes de abrir cualquier chat de IA y redacta tus propios borradores.';
        color = '#d97706';
    } else {
        title = '🔴 Nivel Alto: Dependencia crítica';
        advice = 'La IA está reemplazando tu capacidad de análisis y redacción. Plan de choque: desconecta las extensiones de IA de tu navegador por 7 días y usa el rastreador de abajo para completar al menos 5 tareas 100% por tu cuenta.';
        color = '#dc2626';
    }

    resultBox.style.borderLeftColor = color;
    resultBox.innerHTML = `
        <h3 style="color: ${color}; margin-bottom: 0.5rem;">${title} (Puntuación: ${total}/12)</h3>
        <p>${advice}</p>
    `;
});

// 2. LÓGICA DEL RASTREADOR DE PROGRESO (LocalStorage)
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const streakCount = document.getElementById('streak-count');

let tasks = JSON.parse(localStorage.getItem('autonomousTasks')) || [];

function renderTasks() {
    taskList.innerHTML = '';
    streakCount.textContent = tasks.length;

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>✅ ${task.text} <small style="color: #64748b;">(${task.date})</small></span>
            <button class="delete-btn" onclick="deleteTask(${index})" title="Eliminar">✕</button>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;

    const today = new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });
    tasks.unshift({ text, date: today });
    localStorage.setItem('autonomousTasks', JSON.stringify(tasks));
    
    taskInput.value = '';
    renderTasks();
}

window.deleteTask = function(index) {
    tasks.splice(index, 1);
    localStorage.setItem('autonomousTasks', JSON.stringify(tasks));
    renderTasks();
};

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addTask();
});

// Cargar tareas guardadas al abrir la página
renderTasks();
