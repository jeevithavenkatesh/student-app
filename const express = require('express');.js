const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// In-memory database (array)
let students = [];

// Simulate async database operation
const fakeDBOperation = (data) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(data);
        }, 1000); // 1 second delay
    });
};

// Route to add student
app.post('/students', async (req, res) => {
    try {
        const student = req.body;

        // simulate async DB save
        const savedStudent = await fakeDBOperation(student);

        students.push(savedStudent);

        res.status(201).json({
            message: "Student added successfully",
            data: savedStudent
        });
    } catch (error) {
        res.status(500).json({ error: "Error adding student" });
    }
});

// Route to get all students
app.get('/students', async (req, res) => {
    try {
        // simulate async DB fetch
        const data = await fakeDBOperation(students);

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: "Error retrieving students" });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});