import express from 'express';

import studentRoutes from './routes/student.routes.js';
import teacherRoutes from './routes/teacher.routes.js';
import enrollRoutes from './routes/enroll.routes.js';
import tagRoutes from './routes/tag.routes.js';

import reviewRoutes from './routes/review.routes.js';
import gradeRoutes from './routes/grade.routes.js';
import courseRoutes from './routes/course.routes.js';
import categoryRoutes from './routes/category.routes.js';

import {errorHandler} from "./middlewares/error.middleware.js"

import cors from 'cors'


const app = express();

app.use(express.json());
app.use(cors())

app.use('/categories', categoryRoutes);
app.use('/courses', courseRoutes);
app.use('/grades', gradeRoutes);
app.use('/reviews', reviewRoutes);

app.use('/tags', tagRoutes);
app.use('/enrolls', enrollRoutes);
app.use('/teachers', teacherRoutes);
app.use('/students', studentRoutes);

app.use(errorHandler)

export default app;