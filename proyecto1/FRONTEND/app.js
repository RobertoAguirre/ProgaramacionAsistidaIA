const API_URL = 'http://localhost:3000/api/eventos';

let eventos = [];
let editandoId = null;

async function cargarEventos() {
  try {
    const response = await fetch(API_URL);
    eventos = await response.json();
    renderizarEventos();
  } catch (error) {
    console.error('Error al cargar eventos:', error);
  }
}

async function agregarEvento(evento) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evento)
    });
    const nuevoEvento = await response.json();
    eventos.push(nuevoEvento);
    renderizarEventos();
  } catch (error) {
    console.error('Error al agregar evento:', error);
  }
}

async function actualizarEvento(id, evento) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evento)
    });
    const eventoActualizado = await response.json();
    const index = eventos.findIndex(e => e.id === id);
    if (index !== -1) {
      eventos[index] = eventoActualizado;
    }
    renderizarEventos();
  } catch (error) {
    console.error('Error al actualizar evento:', error);
  }
}

async function eliminarEvento(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    eventos = eventos.filter(e => e.id !== id);
    renderizarEventos();
  } catch (error) {
    console.error('Error al eliminar evento:', error);
  }
}

function renderizarEventos() {
  const lista = document.getElementById('eventosList');
  
  if (eventos.length === 0) {
    lista.innerHTML = '<p class="text-gray-500 text-center">No hay eventos</p>';
    return;
  }
  
  lista.innerHTML = eventos.map(evento => `
    <div class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
      <div class="flex justify-between items-start">
        <div>
          <h3 class="font-semibold text-gray-800">${evento.titulo}</h3>
          <p class="text-sm text-gray-500">${evento.fecha}</p>
          ${evento.descripcion ? `<p class="text-gray-600 mt-2">${evento.descripcion}</p>` : ''}
        </div>
        <div class="flex gap-2">
          <button onclick="editar(${evento.id})" 
            class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 text-sm">
            Editar
          </button>
          <button onclick="eliminar(${evento.id})" 
            class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">
            Eliminar
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function editar(id) {
  const evento = eventos.find(e => e.id === id);
  if (!evento) return;
  
  editandoId = id;
  document.getElementById('titulo').value = evento.titulo;
  document.getElementById('fecha').value = evento.fecha;
  document.getElementById('descripcion').value = evento.descripcion || '';
  
  document.querySelector('#eventoForm button').textContent = 'Actualizar Evento';
}

function eliminar(id) {
  if (confirm('¿Estás seguro de eliminar este evento?')) {
    eliminarEvento(id);
  }
}

document.getElementById('eventoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const evento = {
    titulo: document.getElementById('titulo').value,
    fecha: document.getElementById('fecha').value,
    descripcion: document.getElementById('descripcion').value
  };
  
  if (editandoId) {
    await actualizarEvento(editandoId, evento);
    editandoId = null;
    document.querySelector('#eventoForm button').textContent = 'Agregar Evento';
  } else {
    await agregarEvento(evento);
  }
  
  e.target.reset();
});

cargarEventos();
