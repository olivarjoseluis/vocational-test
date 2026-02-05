let preguntas = []; // Variable global para almacenar los datos cargados

// Función para cargar las preguntas desde el archivo JSON
async function cargarPreguntas() {
  try {
    const respuesta = await fetch('questions.json');
    preguntas = await respuesta.json();
    renderizarPreguntas();
  } catch (error) {
    console.error("Error cargando las preguntas:", error);
    document.getElementById('quiz-form').innerHTML =
      "<p style='color:red;'>Error al cargar las preguntas. Asegúrate de que questions.json esté en la misma carpeta.</p>";
  }
}

// Función para mostrar las preguntas en el HTML
function renderizarPreguntas() {
  const quizForm = document.getElementById('quiz-form');
  quizForm.innerHTML = ''; // Limpiar por si acaso

  preguntas.forEach(q => {
    const div = document.createElement('div');
    div.className = 'question-card';
    div.innerHTML = `
        <span class="question-text">${q.id}. ${q.pregunta}</span>
        <div class="options">
            <label>Nada</label>
            <input type="range" min="1" max="5" value="0" id="q-${q.id}" data-area="${q.area}">
            <label>Mucho</label>
        </div>
    `;
    quizForm.appendChild(div);
  });
}

// Lógica para procesar los resultados
function generateResults() {
  if (preguntas.length === 0) return;

  const results = {
    usuario: "Primo",
    fecha: new Date().toISOString(),
    version: "2026.1", // Marcamos el año actual para tu registro
    respuestas: []
  };

  preguntas.forEach(q => {
    const input = document.getElementById(`q-${q.id}`);
    results.respuestas.push({
      id: q.id,
      area: q.area,
      puntaje: parseInt(input.value)
    });
  });

  // Mostrar el JSON final
  document.getElementById('result-container').style.display = 'block';
  document.getElementById('json-output').value = JSON.stringify(results, null, 2);
  window.scrollTo(0, document.body.scrollHeight);
}

// Ejecutar carga al abrir la página
window.onload = cargarPreguntas;
