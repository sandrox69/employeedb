// Import modules
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

// Create express app BEFORE using it
const app = express();

// Middleware setup
app.use(cors());
app.use(express.json());

// Serve the frontend build
app.use(express.static(path.join(__dirname, '/dist/Frontend')));

// Task1: initiate app and run server at 3000
// Task2: create mongoDB connection 
//Task 2 : write api with error handling and appropriate api mentioned in the TODO below

// MongoDB connection
mongoose.connect('mongodb+srv://sandhwana224512_db_user:uwtXiKEY4za4xtE8@cluster0.lb0lwi3.mongodb.net/employeedb', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.log('❌ MongoDB connection error:', err));

// Employee schema & model
const employeeSchema = new mongoose.Schema({
    name: String,
    location: String,
    position: String,
    salary: Number,
});
const Employee = mongoose.model('Employee', employeeSchema);

// ---------------------- API ROUTES ----------------------

// Get all employees
app.get('/api/employeelist', async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get a single employee by ID
app.get('/api/employeelist/:id', async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) return res.status(404).json({ message: 'Employee not found' });
        res.json(employee);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add new employee
app.post('/api/employeelist', async (req, res) => {
    try {
        const newEmployee = new Employee(req.body);
        await newEmployee.save();
        res.status(201).json(newEmployee);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update employee
app.put('/api/employeelist/:id', async (req, res) => {
    try {
        const updatedEmployee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedEmployee) return res.status(404).json({ message: 'Employee not found' });
        res.json(updatedEmployee);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete employee
app.delete('/api/employeelist/:id', async (req, res) => {
    try {
        const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
        if (!deletedEmployee) return res.status(404).json({ message: 'Employee not found' });
        res.json({ message: 'Employee deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

//! dont delete this code. it connects the front end file.
app.use((req, res) => {
    res.sendFile(path.join(__dirname, '/dist/Frontend/index.html'));
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
