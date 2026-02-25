const Booking = require('../models/Booking');
const Ticket = require('../models/Ticket');

// @desc    Book a ticket
// @route   POST /api/bookings
// @access  Private (User must be logged in)
const createBooking = async (req, res) => {
    try {
        const { ticketId, userId, seatsToBook } = req.body;

        // ১. Ticket-ti database theke khunje ber kora
        const ticket = await Ticket.findById(ticketId);

        if (!ticket) {
            return res.status(404).json({ message: "Ticket not found" });
        }

        // ২. Seat availability check kora
        if (ticket.availableSeats < seatsToBook) {
            return res.status(400).json({ message: "Not enough seats available" });
        }

        // ৩. Ticket-er available seat komiye dewa
        ticket.availableSeats -= seatsToBook;
        await ticket.save();

        // ৪. Booking record toiri kora
        const totalAmount = ticket.price * seatsToBook;
        const booking = await Booking.create({
            user: userId,
            ticket: ticketId,
            seatsBooked: seatsToBook,
            totalAmount: totalAmount
        });

        res.status(201).json({
            message: "Booking Successful!",
            bookingDetails: booking
        });

    } catch (error) {
        res.status(500).json({ message: "Booking failed", error: error.message });
    }
};

module.exports = { createBooking };