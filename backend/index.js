// imports
const express = require("express");
const sqlite3 = require("sqlite3");
const axios = require("axios");
const fs = require("fs");
// setup
app = express();
PORT = 3000;

// middleware
app.use(express.static("public"));
app.use(express.json());

// data
const data = fs.readFileSync("public/data/tours.json");
const tours = JSON.parse(data);

// code
app.get("/tours", (req, res) => {
  return res.json(tours);
});

// run
app.listen(PORT, () => {
  console.log(`App running on PORT: ${PORT}`);
});
