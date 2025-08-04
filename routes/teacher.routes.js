import { Teacher, Course, Enrollment, Student } from '../models/index.js';

import express from 'express';
import {
    getItems,
    getItem,
    createItem,
    updateItem,
    deleteItem
} from '../controllers/teacher.controller.js';



const router = express.Router();


router.get('/courses', async (req, res, next) => {
    try {
        const result = await Teacher.findAll({
            include: [{
                model: Course
            }]
        });


        res.json(result);
    } catch (err) {
        next(err);
    }
});


router.get('/students', async (req, res, next) => {
    try {
        const result = await Teacher.findAll({
            include: [{
                model: Course,
                include: [{
                    model: Enrollment,
                    include: [Student]
                }]
            }]
        });

        // Crea propietat "Students"
        /*
        const result = teachers.map(teacher => {
            const students = teacher.Courses.Enrollments.map(e => e.Student);
            const newCourseOb = {
                ...teacher.toJSON() //crea ojecte simple, per evitar referencies circulars
            }
            delete newCourseOb.Enrollments
            newCourseOb.Students = students
            return newCourseOb
        });
        */

        res.json(result);
    } catch (err) {
        next(err);
    }
});



router.get('/', getItems);
router.post('/', createItem);
router.get('/:id', getItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

export default router;