const express = require("express");
const dotenv = require("dotenv");
const noteRoutes = require("./routes/note.routes");

dotenv.config();

const app = express();

app.use(express.json());

// Routes
app.use("/api/notes", noteRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
    data: null
  });
});

module.exports = app;
