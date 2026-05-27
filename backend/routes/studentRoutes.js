const express = require('express');

const router = express.Router();

const studentController = require('../controllers/studentController');

const authMiddleware = require('../middleware/authMiddleware');


router.get('/students', authMiddleware, studentController.getStudents);

router.post('/students/add', authMiddleware, studentController.addStudent);

router.get('/students/:id', authMiddleware, studentController.getSingleStudent);

router.put('/students/update/:id', authMiddleware, studentController.updateStudent);

router.delete('/students/delete/:id', authMiddleware, studentController.deleteStudent);

module.exports = router;