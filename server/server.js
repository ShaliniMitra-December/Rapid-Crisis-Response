const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let reports = [];
let id = 1;

// CREATE
app.post("/reports", (req, res) => {
  const newReport = {
    id: id++,
    title: req.body.title,
    description: req.body.description,
    status: "Pending"
  };
  reports.push(newReport);
  res.json(newReport);
});

// GET ALL
app.get("/reports", (req, res) => {
  res.json(reports);
});

// GET ONE
app.get("/reports/:id", (req, res) => {
  const report = reports.find(r => r.id == req.params.id);
  res.json(report);
});

// UPDATE
app.put("/reports/:id", (req, res) => {
  const report = reports.find(r => r.id == req.params.id);
  if (report) {
    report.title = req.body.title;
    report.description = req.body.description;
    report.status = req.body.status;
  }
  res.json(report);
});

// DELETE
app.delete("/reports/:id", (req, res) => {
  reports = reports.filter(r => r.id != req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});