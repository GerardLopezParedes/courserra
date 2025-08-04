
import { Enrollment, Student, Course } from '../models/index.js';

import express from 'express';
import {
  getItems,
  getItem,
  createItem,
  updateItem,
  deleteItem
} from '../controllers/course.controller.js';



const router = express.Router();


router.get('/students', async (req, res, next) => {
  try {
    const courses = await Course.findAll({
      include: [{
        model: Enrollment,
        include: [Student]
      }]
    });


    const result = courses.map(course => {
      const students = course.Enrollments.map(e => e.Student);
      const newCourseOb = {
        ...course.toJSON() //crea ojecte simple, per evitar referencies circulars
      }
      delete newCourseOb.Enrollments
      newCourseOb.Students = students
      return newCourseOb
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
});


router.get('/:id/students', async (req, res, next) => {
  try {
    const courseId = req.params.id;
    const enrollments = await Enrollment.findAll({
      where: { course_id: courseId },
      include: [{ model: Student }]
    });
    const students = enrollments.map(e => e.Student);
    res.json(students);
  } catch (err) {
    next(err);
  }
})


router.get('/', getItems);
router.post('/', createItem);
router.get('/:id', getItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);


export default router;