const express = require('express');
const router = express.Router();
const User = require('../models/User'); // আপনার মডেলের পাথ অনুযায়ী চেক করুন
const bcrypt = require('bcryptjs');

// --- ১. রেজিস্ট্রেশন রাউট (User Registration) ---
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // চেক করা ইউজার আগে থেকেই আছে কি না
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        // পাসওয়ার্ড হ্যাশ করা (Security-র জন্য)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // নতুন ইউজার তৈরি
        user = new User({
            name,
            email,
            password: hashedPassword,
            role: role || 'user' // ডিফল্ট রোল 'user'
        });

        await user.save();
        res.status(201).json({ message: "User registered successfully!" });

    } catch (err) {
        console.error("Registration Error:", err);
        res.status(500).json({ message: "Server error during registration" });
    }
});

// --- ২. লগইন রাউট (User Login) ---
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // ১. ইমেইল দিয়ে ইউজার খোঁজা
        const user = await User.findOne({ email });
        if (!user) {
            // ইমেইল না মিললে ৪০১ এরর
            return res.status(401).json({ message: "Invalid Email or User not found" });
        }

        // ২. পাসওয়ার্ড চেক করা (Bcrypt দিয়ে ডিক্রিপ্ট করে মেলানো)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            // পাসওয়ার্ড না মিললে ৪০১ এরর
            return res.status(401).json({ message: "Invalid Password" });
        }

        // ৩. লগইন সফল হলে ডাটা পাঠানো
        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

module.exports = router;