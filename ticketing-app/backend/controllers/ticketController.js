const Ticket = require('../models/Ticket');

// @desc    Search for tickets
// @route   GET /api/tickets/search
const searchTickets = async (req, res) => {
    try {
        const { from, to, vehicleType, date } = req.query;

        let query = {};
        if (from) query.from = { $regex: from, $options: 'i' };
        if (to) query.to = { $regex: to, $options: 'i' };
        if (vehicleType) query.vehicleType = vehicleType;

        if (date) {
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999);
            query.departureTime = { $gte: startOfDay, $lte: endOfDay };
        }

        const tickets = await Ticket.find(query);

        // ALWAYS return an array, even if it's empty
        // This prevents the '.map is not a function' error
        return res.status(200).json(tickets || []);
        
    } catch (error) {
        console.error("Search API Error:", error);
        res.status(500).json({ message: "Server Error", tickets: [] });
    }
};

module.exports = { searchTickets };