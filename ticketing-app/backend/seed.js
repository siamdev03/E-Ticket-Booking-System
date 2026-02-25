const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Ticket = require('./models/Ticket');

dotenv.config();

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected for Seeding..."))
.catch(err => console.log(err));

const dummyTickets = [
    {
        vehicleType: "Bus",
        companyName: "Green Line",
        vehicleNumber: "GL-501",
        from: "Dhaka",
        to: "Chittagong",
        departureTime: new Date("2026-03-01T08:00:00"),
        arrivalTime: new Date("2026-03-01T14:00:00"),
        totalSeats: 40,
        availableSeats: 40,
        price: 1200,
        classType: "AC",
        bookedSeats: []
    },
    {
        vehicleType: "Train",
        companyName: "Suborno Express",
        vehicleNumber: "701",
        from: "Dhaka",
        to: "Chittagong",
        departureTime: new Date("2026-03-01T07:00:00"),
        arrivalTime: new Date("2026-03-01T12:00:00"),
        totalSeats: 60,
        availableSeats: 55,
        price: 800,
        classType: "Snigdha",
        bookedSeats: ["S1", "S2", "S5"]
    },
    {
        vehicleType: "Flight",
        companyName: "US-Bangla",
        vehicleNumber: "USB-102",
        from: "Dhaka",
        to: "Cox's Bazar",
        departureTime: new Date("2026-03-02T10:00:00"),
        arrivalTime: new Date("2026-03-02T11:00:00"),
        totalSeats: 70,
        availableSeats: 70,
        price: 4500,
        classType: "Economy",
        bookedSeats: []
    }
];

const seedDB = async () => {
    try {
        await Ticket.deleteMany(); // Purono data thakle muche felbe
        await Ticket.insertMany(dummyTickets);
        console.log("Data Seeded Successfully! ✅");
        process.exit();
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedDB();