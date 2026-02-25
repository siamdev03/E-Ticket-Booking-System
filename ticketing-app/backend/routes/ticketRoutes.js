const express = require('express');
const router = express.Router();
const { searchTickets } = require('../controllers/ticketController');
const Ticket = require('../models/Ticket');
// Search route define kora
router.get('/all', async (req, res) => {
    try {
        const tickets = await Ticket.find(); // ডাটাবেজ থেকে সব আনা
        res.json(tickets);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});
router.get('/search', searchTickets);
router.get('/:id', async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) return res.status(404).json({ message: "Ticket not found" });
        res.json(ticket);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error });
    }
});
module.exports = router;