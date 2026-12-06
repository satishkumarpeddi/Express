// Session Management In JavaScript

const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const session = require("express-session");
require("dotenv").config({
  path: path.resolve(__dirname, "./.env"),
});
const PORT = process.env.PORT;
const SECRET = process.env.SECRET;
const app = express();
// app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Session Configuration
app.use(
  session({
    secret: SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 60000,
      httpOnly: true,
    },
  }),
);

// Home Page

app.get("/", (req, res) => {
  res.send(`
        <h1>Session Management</h1>
        <form action="/login" method="POST">
            <input name="username" placeholder="Enter username" required>
            <button type="submit">Login</button>
        </form>
    `);
});

// Login and create session
app.post("/login", (req, res) => {
  const username = req.body.username;
  req.session.username = username;

  res.cookie("username", username, {
    httpOnly: true,
    maxAge: 60000,
  });

  res.send(`
        <h2>Login Successful!</h2>
        <a href="/profile">View Profile</a>
    `);
});

app.get("/profile", (req, res) => {
  if (req.session.username) {
    res.send(`
            <h1>Welcome ${req.session.username}</h1>
            <a href="/logout">Logout</a>
        `);
  } else {
    res.send("Please login first.");
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.send("Logged out successfully!!!");
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running http://localhost:${PORT}`);
});
