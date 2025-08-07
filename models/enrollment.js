// models/Enrollment.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Enrollment = sequelize.define('Enrollment', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  userId: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  courseId: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  enrollmentDate: { 
    type: DataTypes.DATE, 
    allowNull: false 
  }
}, {
  tableName: 'enrollments',
  timestamps: false // No hay createdAt ni updatedAt explícitos
});

export default Enrollment;
