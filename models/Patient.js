const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
    contact: { type: String, required: true },
    address: { type: String },
    medicalHistory: { type: [String], default: [] },
    currentMedications: { type: [String], default: [] },
    admissionDate: { type: Date, default: Date.now },
    discharged: { type: Boolean, default: false }
});

module.exports = mongoose.model("Patient", patientSchema);
