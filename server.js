// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const path = require('path');
// const sequelize = require('./db');
// const Usuario = require('./models/Usuario');

// const app = express();
// app.use(cors());
// app.use(express.json()); 
// app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // servir imágenes

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/usuarios'); // carpeta donde se guardarán las imágenes
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname)); // nombre único
//   }
// });
// const upload = multer({ storage });

// sequelize.sync().then(() => console.log('Tablas sincronizadas'));

// app.post('/api/usuarios', upload.single('imagen'), async (req, res) => {
//   try {
//     const { nombre, email, telefono, password } = req.body;

//      if (!nombre || !email || !telefono || !password) {
//       return res.status(400).json({ error: 'Todos los campos son obligatorios' });
//     }

//      const imagenUrl = req.file ? `/uploads/usuarios/${req.file.filename}` : null;

//     const usuario = await Usuario.create({ nombre, email, telefono, password, imagenUrl });
//     res.json({ mensaje: 'Usuario registrado correctamente', usuario });

//   } catch (error) {
//     console.error('Error al registrar usuario:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// app.listen(3000, () => console.log('Servidor en http://192.168.1.1:3000'));

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sequelize = require('./db');
const Usuario = require('./models/Usuario');

const app = express();
app.use(cors());
app.use(express.json());


const uploadDir = path.join(__dirname, 'uploads/usuarios');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // carpeta donde se guardarán las imágenes
  },
  filename: (req, file, cb) => {  
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

sequelize.sync().then(() => console.log('Tablas sincronizadas correctamente'));

app.post('/api/usuarios', upload.single('imagen'), async (req, res) => {
  try {
    const { nombre, email, telefono, password } = req.body;

    if (!nombre || !email || !telefono || !password) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }
    
    const imagenUrl = req.file ? `/uploads/usuarios/${req.file.filename}` : null;
    
    const usuario = await Usuario.create({
      nombre,
      email,
      telefono,
      password,
      imagenUrl
    });

    res.json({
      mensaje: 'Usuario registrado correctamente',
      usuario
    });

  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => console.log('Servidor ejecutándose en http://192.168.1.1:3000'));
