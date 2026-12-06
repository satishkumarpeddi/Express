const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const path = require("path");
const { error } = require("console");
require("dotenv").config({
  path: path.resolve(__dirname, "./.env"),
});
const PORT = process.env.PORT;
const app = express();
app.use(express.json());

const users = [];

app.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = users.find((user) => user.email === email);

  if (existingUser) {
    return res.status(409).json({
      message: "User already exists",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    username,
    email,
    password: hashedPassword,
  });

  res.status(201).json({
    message: "Registration Successful",
  });
});

app.post("/login", async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  const user = users.find((user) => user.email === email);

  if (!user) {
    return res.status(404).json({
      message: "User ",
    });
  }

  const isPassword = bcrypt.compare(password, user.password);

  if (!isPassword) {
    return res.status(401).json({
      message: "Invalid Credentials",
    });
  }

  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.json({
    message: "Login Successful",
    token,
  });
});

const authentication = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    res.status(401).json({
      message: "Token required",
    });
  }

  const token = authHeader;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

app.get("/profile", authentication, (req, res) => {
  res.json({
    message: "Welcome to your profile",
    user: req.user,
  });
});

//Global Middleware

app.use((err, req, res, next) => {
  try {
    console.error(err.stack);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:3000`);
});
