const express = require("express");
const app = express();
const PORT = 4000;

// Middleware to parse JSON request bodies
app.use(express.json());

// 1️ GET route (homepage)
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Express server!",
    status: "success",
  });
});

// 2️ GET route with route params
app.get("/users/:id", (req, res) => {
  const { id } = req.params;
  res.json({
    message: `Fetching user with ID: ${id}`,
    userId: id,
  });
});

// 3️ GET route with query params
app.get("/search", (req, res) => {
  const { name, age } = req.query;
  res.json({
    message: "Search results",
    searchQuery: { name, age },
  });
});

// 4️ POST route accepting JSON
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required",
    });
  }
  res.status(201).json({
    message: "User created successfully",
    user: { name, email },
  });
});

// 5️ PUT route for updating a user
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  res.json({
    message: `User with ID ${id} updated`,
    updatedUser: { id, name, email },
  });
});

// 6️ DELETE route
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  res.json({
    message: `User with ID ${id} deleted`,
  });
});

// 7️ Handle invalid routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
