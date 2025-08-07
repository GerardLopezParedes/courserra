import express from 'express';

import studentRoutes from './routes/student.routes.js';
import teacherRoutes from './routes/teacher.routes.js';
import enrollRoutes from './routes/enroll.routes.js';
import tagRoutes from './routes/tag.routes.js';

import reviewRoutes from './routes/review.routes.js';
import gradeRoutes from './routes/grade.routes.js';
import courseRoutes from './routes/course.routes.js';
import categoryRoutes from './routes/category.routes.js';

import { errorHandler } from "./middlewares/error.middleware.js";

import cors from 'cors';

import authRoutes from './routes/auth.routes.js';

import User from './models/user.js';
import { sequelize } from './config/db.js';

import path from 'path';
import { fileURLToPath } from 'url';

// Obtener __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(cors());

app.use('/categories', categoryRoutes);
app.use('/courses', courseRoutes);
app.use('/grades', gradeRoutes);
app.use('/reviews', reviewRoutes);

app.use('/tags', tagRoutes);
app.use('/enrolls', enrollRoutes);
app.use('/teachers', teacherRoutes);
app.use('/students', studentRoutes);

app.use('/auth', authRoutes);

app.use(errorHandler);

// Ruta raíz para enviar index.html manualmente (opcional)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

sequelize.sync()
  .then(() => {
    console.log('Base de datos sincronizada');
  })
  .catch(err => {
    console.error('Error al sincronizar la base de datos:', err);
  });

export default app;
