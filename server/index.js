const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.get("/api", (req, res) => {
  res.json({ message: "Backend working 🚀" });
});

mongoose.connect("mongodb://mongo:27017/test");

app.listen(5000, () => console.log("Server running"));