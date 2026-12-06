const mongoose = require("mongoose");
const express = require("express");

const app = express();
app.use(express.json());

const studentSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
});

const Student = mongoose.model("Student", studentSchema);

mongoose
  .connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("Mongodb Connected Successfully"))
  .catch((error) => console.log("Error is connecting mongodb..", error));

app.post("/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ message: "Email already exists in the database." });
    }
    res.status(400).json({ error: error.message });
  }
});

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.put("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    res.json(student);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete("/student/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    res.json({ message: "Student deleted successfully!!!" });
  } catch (error) {
    res.status(400).json({
      message: "Student not found",
    });
  }
});

mongoose.connection.once("open", () => {
  app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port :3000");
  });
});
