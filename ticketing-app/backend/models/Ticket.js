const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    vehicleType: { type: String, required: true }, // Bus, Train, Flight
    companyName: { type: String, required: true },
    vehicleNumber: { type: String },
    from: { type: String, required: true },
    to: { type: String, required: true },
    departureTime: { type: Date, required: true },
    arrivalTime: { type: Date, required: true },
    price: { type: Number, required: true },
    classType: { type: String }, // AC, Non-AC, Snigdha
    totalSeats: { type: Number, default: 40 },
    bookedSeats: { type: [String], default: [] } // Eikhane booked seat gulo thakbe
});

module.exports = mongoose.model('Ticket', ticketSchema);