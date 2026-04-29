const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    roomNumber: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    status: {
        type: String,
        enum: ['Free', 'Occupied', 'Cleaning', 'Dirty'],
        default: 'Free'
    }
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);
