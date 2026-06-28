const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
    rollNumber: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    marks: {
        math: { type: Number, default: 0 },
        science: { type: Number, default: 0 },
        english: { type: Number, default: 0 }
    },
    attendance: { type: Number, default: 100 } // Managed as a percentage
});

module.exports = mongoose.model('Student', StudentSchema);