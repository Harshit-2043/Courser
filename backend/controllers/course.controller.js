
const Course = require('../models/Course.model');
const User = require('../models/user.model');


const getCourses = async (req, res) => {
    try {
        
        const courses = await Course.find({ isPublished: true }).select('-lessons');
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching courses', error: error.message });
    }
};


const getCourseById = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (course) {
            res.status(200).json(course);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching course', error: error.message });
    }
};


const enrollCourse = async (req, res) => {
    const { userId } = req.body;
    const courseId = req.params.id;

    try {
        const course = await Course.findById(courseId);
        const user = await User.findById(userId);

        if (!course || !user) {
            return res.status(404).json({ message: 'Course or User not found' });
        }


        if (course.enrolledUsers.includes(userId)) {
            return res.status(400).json({ message: 'Already enrolled in this course.' });
        }

        
        course.enrolledUsers.push(userId);
        await course.save();

        
        user.enrolledCourses.push(courseId);
        await user.save();

        res.status(200).json({ message: 'Successfully enrolled! Start learning now.', courseId });

    } catch (error) {
        res.status(500).json({ message: 'Enrollment failed.', error: error.message });
    }
};

module.exports = { getCourses, getCourseById, enrollCourse };