const express = require('express');
const { getCourses, getCourseById, enrollCourse } = require('../controllers/course.controller'); 
const router = express.Router(); // 

router.get('/', getCourses);
router.get('/:id', getCourseById);
router.post('/:id/enroll', enrollCourse);

module.exports = router; 