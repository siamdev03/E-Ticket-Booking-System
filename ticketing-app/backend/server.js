// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db.js');
const ticketRoutes = require('./routes/ticketRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const authRoutes = require('./routes/authRoutes');
const Ticket = require('./models/Ticket');
const Booking = require('./models/Booking');

// Configuration Load
dotenv.config();

// Database-er sathe connect kora
connectDB();

const app = express();

// Middleware
app.use(cors()); // Onno domain (Frontend) theke request allow korar jonno
app.use(express.json()); // JSON data parse korar jonno
app.use('/api/tickets', ticketRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/auth', authRoutes);
// Sample Route (Test korar jonno)
app.get('/', (req, res) => {
  res.send('Ticketing System API is running');
});
app.get('/api/bookings/:userName', async (req, res) => {
    try {
        // Ticket model-er details soho booking data niye asha
        const userBookings = await Booking.find({ userName: req.params.userName })
                                          .populate('ticketId'); 
        res.status(200).json(userBookings);
    } catch (error) {
        res.status(500).json({ message: "Error fetching bookings" });
    }
});
// Simulation logic directly in server.js for quick testing
app.post('/api/payment/simulate', async (req, res) => {
    const { ticketId, seats, amount, userName } = req.body;

    try {
        // 1. Generate Fake Transaction ID
        const trxId = `TXN-${Math.floor(Math.random() * 10000000)}`;

        // 2. Create and Save Booking Record
        const newBooking = new Booking({
            userName,
            ticketId,
            seatsBooked: seats,
            totalAmount: amount,
            transactionId: trxId
        });
        await newBooking.save();

        // 3. Update Ticket Model: Add selected seats to bookedSeats array
        await Ticket.findByIdAndUpdate(ticketId, {
            $push: { bookedSeats: { $each: seats } }
        });

        res.status(200).json({ 
            success: true, 
            message: "Booking confirmed in database!", 
            booking: newBooking 
        });

    } catch (error) {
        console.error("Booking Error:", error);
        res.status(500).json({ success: false, message: "Database update failed" });
    }
});
app.post('/api/tickets/add', async (req, res) => {
    try {
        const newTicket = new Ticket(req.body);
        await newTicket.save();
        res.status(201).json(newTicket);
    } catch (error) {
        res.status(400).json({ message: "Error adding ticket" });
    }
});
app.get('/api/tickets/all', async (req, res) => {
    try {
        const tickets = await Ticket.find().sort({ createdAt: -1 });
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: "Error fetching tickets" });
    }
});

// 2. Delete a ticket
app.delete('/api/tickets/:id', async (req, res) => {
    try {
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({ message: "Ticket deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting ticket" });
    }
});

// Port define kora
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
});