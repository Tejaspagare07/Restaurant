
const express = require("express");

const app = express();

const PORT = 5000;

// Middleware
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to my Node.js and Express.js Backend!");
});

// API route
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Tejas" },
    { id: 2, name: "Rahul" }
  ]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
