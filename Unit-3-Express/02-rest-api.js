const express = require("express");
const app = express();
app.use(express.json());

const students = [{ id: 1, name: "Anoop" }];

app.get("/students", (req, res) => {
    res.json(students);
});

app.post("/students", (req, res) => {
    const student = { id: students.length + 1, name: req.body.name };
    students.push(student);
    res.status(201).json(student);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/students");
});









