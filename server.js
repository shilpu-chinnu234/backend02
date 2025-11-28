const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Homepage route
app.get("/", (req, res) => {
  res.send("Employee Management Backend is running");
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Employee Schema
const Employee = mongoose.model("Employee", {
  name: String,
  position: String,
  salary: Number
});

// Get all employees
app.get("/employees", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// Add employee
app.post("/employees", async (req, res) => {
  const employee = new Employee(req.body);
  await employee.save();
  res.json({ message: "Employee added" });
});

// Update employee
app.put("/employees/:id", async (req, res) => {
  await Employee.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Employee updated" });
});

// Delete employee
app.delete("/employees/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
