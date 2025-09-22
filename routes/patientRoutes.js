const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");

// Add new patient
router.post("/patients", async (req, res) => {
    try {
        const newPatient = await Patient.create(req.body);
        res.status(201).json(newPatient);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Update patient details
router.put("/patients/:id", async (req, res) => {
    try {
        const updatedPatient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedPatient) return res.status(404).json({ error: "Patient not found" });
        res.json(updatedPatient);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Delete / discharge patient
router.delete("/patients/:id", async (req, res) => {
    try {
        const deletedPatient = await Patient.findByIdAndDelete(req.params.id);
        if (!deletedPatient) return res.status(404).json({ error: "Patient not found" });
        res.json({ message: "Patient record deleted successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
