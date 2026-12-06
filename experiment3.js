const express = require("express");
const path = require("path");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use(cors());
let students = [
  { id: 1, name: "Satish", course: "CSE" },
  { id: 2, name: "Rahul", course: "IT" },
];

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.post("/api/students", (req, res) => {
  const student = {
    id: Date.now(),
    name: req.body.name,
    course: req.body.course,
  };

  students.push(student);
  res.status(200).json(student);
});

app.put("/api/student/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));

  if (!student) {
    return res.status(404).json({ message: "Not found" });
  }

  student.name = req.body.name;
  student.course = req.body.course;

  res.json(student);
});

app.delete("/api/student/:id", (req, res) => {
  students = students.filter((s) => s.id !== Number(req.params.id));

  res.json({ message: "Student deleted" });
});

app.listen(3000, () => {
  console.log("Server is running on port : 3000");
});
