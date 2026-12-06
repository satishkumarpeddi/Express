const express = require("express");
const path = require("path");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
require("dotenv").config({
  path: path.resolve(__dirname, "./.env"),
});

const app = express();
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

const JWT_SECRET = process.env.JWT_SECRET;
const PORT = process.env.PORT;

const users = [];

app.get("/api/student", (req, res) => {
  try {
    res.send(`
    <form action="/api/signup" method="post">
    <input type="text" name="name" id="name" placeholder="Enter your name" required>
    <input type="email" name="email" id="email" placeholder="Enter your email" required>
    <input type="text" name="password" id="password" placeholder="Enter your password" required>
    <button type="submit">Submit</button>
    </form>
  `);
  } catch (error) {
    res.status(401).json({ message: "Unauthorized access" });
  }
});

app.get("/api/student/login", (req, res) => {
  try {
    res.send(`
    <form action="/api/login" method="post">
    <input type="email" name="email" id="email" placeholder="Enter your email" required>
    <input type="text" name="password" id="password" placeholder="Enter your password" required>
    <button type="submit">Submit</button>
    </form>
  `);
  } catch (error) {
    res.status(401).json({ message: "Unauthorized access" });
  }
});

app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userEmail = users.find((user) => user.email === email);
    if (userEmail)
      return res.status(409).json({ message: "User already exists" });
    users.push({ name, email, password: await bcrypt.hash(password, 10) });
    res.status(201).send(`<h1>"User created successfully"</h1>
        <a href="/api/student/login"> Login Page </a>`);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.find((user) => user.email === email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const isPassword = await bcrypt.compare(password, user.password);
    if (!isPassword)
      return res.status(404).json({ message: "Invalid Email/Password" });

    let token = jwt.sign({ email: user.email }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 3600000,
      sameSite: "lax",
    });
    res.status(200).send(`
            <h3>${user.email}</h3>
            <p>token:${token}</p>
            <a href="/profile"> Profile Page </a>`);
  } catch (error) {
    res.status(401).send(error.message);
  }
});

const authentication = (req, res, next) => {
  const authHeader = req.cookies.token;

  if (!authHeader) return res.status(404).json({ message: "Token not found" });
  try {
    const decode = jwt.verify(authHeader, JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

app.get("/profile", authentication, (req, res) => {
  res.send(`
        <h1>User Information</h1>
        <p>Email: ${req.user.email}</p>`);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
