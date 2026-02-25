const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking'); // পাথ ঠিক আছে কি না নিশ্চিত করুন

router.post('/create', async (req, res) => {
    try {
        console.log("Request Body Received:", req.body); // টার্মিনালে ডাটা চেক করার জন্য

        const { ticketId, userName, seatsBooked, totalAmount, paymentMethod, transactionId } = req.body;

        // ভ্যালিডেশন: কোনো ডাটা মিসিং কি না
        if (!ticketId || !userName || !seatsBooked || !transactionId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const newBooking = new Booking({
            ticketId,
            userName,
            seatsBooked,
            totalAmount,
            paymentMethod,
            transactionId
        });

        const savedBooking = await newBooking.save();
        console.log("Booking Saved Successfully:", savedBooking._id);
        
        res.status(201).json(savedBooking);

    } catch (err) {
        // এই এরর মেসেজটি আপনার ব্যাকএন্ড টার্মিনালে দেখা যাবে
        console.error("❌ MongoDB Save Error:", err.message);
        res.status(500).json({ message: "Database Error", error: err.message });
    }
});

module.exports = router;