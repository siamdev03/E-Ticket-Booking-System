// backend/controllers/paymentController.js
const Booking = require('../models/Booking');

const simulatePayment = async (req, res) => {
    const { ticketId, seats, amount, userId } = req.body;
    
    // Test purpose-e amra dhorbo payment shob somoy success hobe
    try {
        const newBooking = new Booking({
            user: userId,
            ticket: ticketId,
            seatsBooked: seats,
            totalAmount: amount,
            status: 'Confirmed', // Fake payment tai direct confirm
            paymentStatus: 'Paid',
            transactionId: `FAKE-TXN-${Date.now()}`
        });

        await newBooking.save();
        res.status(200).json({ success: true, message: "Payment Successful!", booking: newBooking });
    } catch (error) {
        res.status(500).json({ success: false, message: "Payment Failed" });
    }
};