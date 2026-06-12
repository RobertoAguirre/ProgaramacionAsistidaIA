const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let agenda = [];//arreglo

//mi endpoint de prueba
app.get('/api/saludo',(req,res)=>{
  res.json('Hola mundo');
});

//endpoint para obtener todos los eventos
app.get('/api/eventos', (req, res) => {
  res.json(agenda);
});

//endpoint para crear un nuevo evento
app.post('/api/eventos', (req, res) => {
  const evento = {
    id: Date.now(),
    titulo: req.body.titulo,
    fecha: req.body.fecha,
    descripcion: req.body.descripcion || ''
  };
  agenda.push(evento);
  res.json(evento);
});

app.put('/api/eventos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = agenda.findIndex(e => e.id === id);
  
  if (index !== -1) {
    agenda[index] = {
      ...agenda[index],
      titulo: req.body.titulo,
      fecha: req.body.fecha,
      descripcion: req.body.descripcion || ''
    };
    res.json(agenda[index]);
  } else {
    res.status(404).json({ error: 'Evento no encontrado' });
  }
});

app.delete('/api/eventos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = agenda.findIndex(e => e.id === id);
  
  if (index !== -1) {
    agenda.splice(index, 1);
    res.json({ mensaje: 'Evento eliminado' });
  } else {
    res.status(404).json({ error: 'Evento no encontrado' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
