// Basic Routing using params and query

const express = require("express");
const path = require("path");
require("dotenv").config({
  path: path.resolve(__dirname, "./.env"),
});

/***
 * const express = require('express') --> type = "commonjs"
 * import express from 'express' --> type = "module"
 * REST API --> Representational state transfer application programming interface
 */

const app = express();

// Build-In Middleware
app.use(express.json());

// Custom middleware

/**
 * app.use((req,res,next)=>{
 *      console.log(`${req.method} ${req.url}`)
 *      next();
 * })
 */

const PORT = process.env.PORT;

// Home route

app.get("/", (req, res) => {
  res.send("<h1>Welcome to ExpressJS</h1>");
});

// About route

app.get("/about", (req, res) => {
  res.send("<h2>About Page</h2>");
});

// Route Parameters

app.get("/user/:id", (req, res) => {
  const id = req.params.id;

  res.send(`<h2>User ID: ${id}</h2>`);
});

app.get("/student/:name/:age", (req, res) => {
  const name = req.params.name;
  const age = req.params.age;

  res.send(`<h2>Name: ${name}, Age: ${age}</h2>`);
});

app.get("/search", (req, res) => {
  const name = req.query.name;
  const age = req.query.age;

  res.send(`</h2>Name: ${name}, Age: ${age}</h2>`);
});

app.get("/build-url", (req, res) => {
  const id = 101;

  const url = `/user/${id}`;

  res.send(`
    <h2>Generated URL: ${url}</h2>
    <a href="${url}">Visit User</a>
    `);
});

// Global error handler
/**
 * app.use((err,req,res,next)=>{
 *      console.error(err.stack)
 *      res.status(500).json({
 *          error:"Internal Server Error"
 *      })
 * })
 */

app.listen(PORT, () => {
  console.log(`Server is running http://localhost:${PORT}`);
});
