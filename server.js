const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para parsear JSON
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta para registrar el nombre en los logs
app.post('/log-name', (req, res) => {
  const { name } = req.body;

  if (name) {
    // Registrar el nombre en los logs de Vercel
    console.log(`Nombre ingresado: ${name}`);
    res.status(200).send({ message: 'Nombre registrado con éxito.' });
  } else {
    res.status(400).send({ error: 'No se proporcionó un nombre.' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n✨ ¡Servidor iniciado con éxito! ✨`);
  console.log(`🌐 Abre tu navegador en: http://localhost:${PORT}`);
  console.log(`\n💖 ¡Crea tu corazón personalizado! 💖\n`);
});