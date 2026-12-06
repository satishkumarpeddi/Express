const express = require("express");
const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "./.env"),
});

const app = express();
app.set("view engine", "ejs");

const PORT = process.env.PORT;

const students = [
  { name: "Satish", course: "CSE" },
  { name: "Rahul", course: "IT" },
  { name: "Kiran", course: "ECE" },
];

app.get("/", (req, res) => {
  res.render("index", {
    title: "Student Information",
    students: students,
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:3000`);
});
