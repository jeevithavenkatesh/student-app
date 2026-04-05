const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

let students = [];

app.get('/students', (req, res) => {
    res.json(students);
});

app.post('/students', (req, res) => {
    students.push(req.body);
    res.json({ message: "Added", data: req.body });
});

app.put('/students/:index', (req, res) => {
    const index = req.params.index;

    if (students[index]) {
        students[index] = req.body;
        res.json({ message: "Updated", data: students[index] });
    } else {
        res.status(404).json({ message: "Not found" });
    }
});

app.delete('/students/:index', (req, res) => {
    const index = req.params.index;

    if (students[index]) {
        const deleted = students.splice(index, 1);
        res.json({ message: "Deleted", data: deleted });
    } else {
        res.status(404).json({ message: "Not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});