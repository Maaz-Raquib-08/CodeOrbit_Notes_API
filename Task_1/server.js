// Import Express to create the backend server.
const express = require("express");
const noteRoutes = require("./routes/noteRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: allows Express to read JSON data sent in request bodies.
app.use(express.json());

// A small welcome route to check whether the API is running.
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the CodeOrbit Notes Management API",
    endpoints: {
      getAllNotes: "GET /api/notes",
      getNoteById: "GET /api/notes/:id",
      createNote: "POST /api/notes",
      updateNote: "PUT /api/notes/:id",
      deleteNote: "DELETE /api/notes/:id"
    }
  });
});

// All note-related endpoints begin with /api/notes.
app.use("/api/notes", noteRoutes);

// Handle unknown routes.
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// Handle invalid JSON and unexpected server errors.
app.use((err, req, res, next) => {
  console.error(err);

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON in request body."
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error."
  });
});

// Start the server.
app.listen(PORT, () => {
  console.log(`Notes API is running at http://localhost:${PORT}`);
});