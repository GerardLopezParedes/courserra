import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

// MODELS

export const Student = sequelize.define('Student', {
    student_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    first_name: DataTypes.STRING,
    last_name: DataTypes.STRING,
    email: DataTypes.STRING,
    registration_date: DataTypes.DATE
}, { tableName: 'students', timestamps: false });

export const Teacher = sequelize.define('Teacher', {
    teacher_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    first_name: DataTypes.STRING,
    last_name: DataTypes.STRING,
    email: DataTypes.STRING
}, { tableName: 'teachers', timestamps: false });

export const Category = sequelize.define('Category', {
    category_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING
}, { tableName: 'categories', timestamps: false });

export const Course = sequelize.define('Course', {
    course_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: DataTypes.STRING,
    category_id: { type: DataTypes.INTEGER, references: { model: 'categories', key: 'category_id' } },
    teacher_id: { type: DataTypes.INTEGER, references: { model: 'teachers', key: 'teacher_id' } },
    created_at: DataTypes.DATE
}, { tableName: 'courses', timestamps: false });

export const Enrollment = sequelize.define('Enrollment', {
    enrollment_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    student_id: { type: DataTypes.INTEGER, references: { model: 'students', key: 'student_id' } },
    course_id: { type: DataTypes.INTEGER, references: { model: 'courses', key: 'course_id' } },
    enrollment_date: DataTypes.DATE,
    progress: DataTypes.DECIMAL(5, 2)
}, { tableName: 'enrollments', timestamps: false });

export const Tag = sequelize.define('Tag', {
    tag_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: DataTypes.STRING
}, { tableName: 'tags', timestamps: false });

export const CourseTag = sequelize.define('CourseTag', {
    course_id: {
        type: DataTypes.INTEGER,
        references: { model: 'courses', key: 'course_id' },
        primaryKey: true
    },
    tag_id: {
        type: DataTypes.INTEGER,
        references: { model: 'tags', key: 'tag_id' },
        primaryKey: true
    }
}, { tableName: 'course_tags', timestamps: false });

export const Grade = sequelize.define('Grade', {
    grade_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    enrollment_id: { type: DataTypes.INTEGER, references: { model: Enrollment, key: 'enrollment_id' } },
    exam_date: DataTypes.DATE,
    score: DataTypes.DECIMAL(5, 2)
}, { tableName: 'grades', timestamps: false });

export const Review = sequelize.define('Review', {
    review_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    enrollment_id: { type: DataTypes.INTEGER, references: { model: Enrollment, key: 'enrollment_id' } },
    review_date: DataTypes.DATE,
    rating: DataTypes.INTEGER,
    comment: DataTypes.TEXT
}, { tableName: 'reviews', timestamps: false });

// RELACIONS

// Course -> Teacher & Category
Course.belongsTo(Teacher, { foreignKey: 'teacher_id' });
Course.belongsTo(Category, { foreignKey: 'category_id' });
Teacher.hasMany(Course, { foreignKey: 'teacher_id' });
Category.hasMany(Course, { foreignKey: 'category_id' });

// Course <-> Tag (Many-to-Many)
Course.belongsToMany(Tag, { through: CourseTag, foreignKey: 'course_id' });
Tag.belongsToMany(Course, { through: CourseTag, foreignKey: 'tag_id' });

// Enrollment -> Student & Course
Enrollment.belongsTo(Student, { foreignKey: 'student_id' });
Enrollment.belongsTo(Course, { foreignKey: 'course_id' });
Student.hasMany(Enrollment, { foreignKey: 'student_id' });
Course.hasMany(Enrollment, { foreignKey: 'course_id' });

// Grade & Review -> Enrollment
Grade.belongsTo(Enrollment, { foreignKey: 'enrollment_id' });
Review.belongsTo(Enrollment, { foreignKey: 'enrollment_id' });
Enrollment.hasMany(Grade, { foreignKey: 'enrollment_id' });
Enrollment.hasMany(Review, { foreignKey: 'enrollment_id' });

export {
    sequelize
};
