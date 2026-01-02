const express = require('express');
const router = express.Router();

let students = [
    { id: 1, name: "Akash", dept: "CSE", age: 23 },
    { id: 2, name: "Bala", dept: "CSE", age: 23 }
];

/* GET all students */
router.get('/', (req, res) => {
    res.json(students);
});

/* POST - add new student */
router.post('/', (req, res) => {
    const { name, dept, age } = req.body;

    // validation
    if (!name || !dept || age === undefined) {
        return res.status(400).json({
            message: "name, dept and age are required"
        });
    }

    if (typeof age !== "number") {
        return res.status(400).json({
            message: "age must be a number"
        });
    }

    const newStudent = {
        id: students.length > 0 ? students[students.length - 1].id + 1 : 1,
        name,
        dept,
        age
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

/* UPDATE single student */
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, dept, age } = req.body;

    let found = false;

    students = students.map(student => {
        if (student.id === id) {
            found = true;
            return {
                ...student,
                name: name ?? student.name,
                dept: dept ?? student.dept,
                age: age ?? student.age
            };
        }
        return student;
    });

    if (!found) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json({
        message: "Student updated successfully",
        student: students.find(s => s.id === id)
    });
});

module.exports = router;
