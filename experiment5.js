/***
 * Express.js - Accept, Process and Display Form Data
 */

const express = require("express");
const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "./.env"),
});
const PORT = process.env.PORT;
const app = express();
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).send(`
        <h1> Student Registration Form</h1>
        <form action="/submit" method="POST">
        <input type="text" id="name" name="name" placeholder="Enter Name" required/>
        <input type="email" id="email" name="email" placeholder="Enter Eamil" required/>
        <input type="text" id="course" name="course" placeholder="Enter Course" required/>
        <button type="submit">Submit</button>
        </form>
    `);
});

app.post("/submit", (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  const course = req.body.course;

  res.status(200).send(`
        <h1>Registration Successful</h1>
        <h2>Student Details</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Course: ${course}</p>
        <a href="/">Go Back</a>
        `);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:3000`);
});
