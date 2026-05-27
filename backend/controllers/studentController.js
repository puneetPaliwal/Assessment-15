const Student = require('../models/Student');


// Get All Students
exports.getStudents = async (req, res) => {

    try {

        const search = req.query.search || '';

        const students = await Student.find({

            $or: [

                { name: { $regex: search, $options: 'i' } },

                { course: { $regex: search, $options: 'i' } },

                { city: { $regex: search, $options: 'i' } }

            ]

        });

        res.json(students);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });
    }
};


// Add Student
exports.addStudent = async (req, res) => {

    try {

        const student = await Student.create(req.body);

        res.status(201).json({

            message: 'Student Added Successfully',

            student

        });

    } catch (err) {

        res.status(400).json({
            error: err.message
        });
    }
};


// Get Single Student
exports.getSingleStudent = async (req, res) => {

    try {

        const student = await Student.findById(req.params.id);

        res.json(student);

    } catch (err) {

        res.status(404).json({
            error: 'Student Not Found'
        });
    }
};


// Update Student
exports.updateStudent = async (req, res) => {

    try {

        const student = await Student.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        res.json({

            message: 'Student Updated Successfully',

            student

        });

    } catch (err) {

        res.status(400).json({
            error: err.message
        });
    }
};


// Delete Student
exports.deleteStudent = async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: 'Student Deleted Successfully'
        });

    } catch (err) {

        res.status(400).json({
            error: err.message
        });
    }
};