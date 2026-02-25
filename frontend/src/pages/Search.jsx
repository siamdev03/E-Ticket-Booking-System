import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Search = () => {
    const [tickets, setTickets] = useState([]);
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const navigate = useNavigate();

    // শুরুতে সব টিকিট দেখাবে অথবা খালি থাকবে (আপনার ইচ্ছা অনুযায়ী)
    useEffect(() => {
        fetchAllTickets();
    }, []);

    const fetchAllTickets = async () => {
        const res = await axios.get('http://localhost:3000/api/tickets/all');
        setTickets(res.data);
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.get(`http://localhost:3000/api/tickets/search?from=${from}&to=${to}`);
            setTickets(res.data);
        } catch (err) {
            console.error("Search failed");
        }
    };

    return (
        <div style={pageContainer}>
            {/* --- Hero Section with Search Form --- */}
            <div style={heroSection}>
                <h1 style={heroTitle}>Find Your Perfect Journey 🚌✈️🚆</h1>
                <form onSubmit={handleSearch} style={searchBox}>
                    <input 
                        type="text" 
                        placeholder="From (e.g. Dhaka)" 
                        value={from} // এটি স্টেট থেকে ভ্যালু নিবে
                        onChange={(e) => setFrom(e.target.value)} 
                        style={searchInput} 
                        required 
                    />
                    <span style={arrowIcon}>➔</span>
                    <input 
                        type="text" 
                        placeholder="To (e.g. Cox's Bazar)" 
                        value={to} // এটি স্টেট থেকে ভ্যালু নিবে
                        onChange={(e) => setTo(e.target.value)} 
                        style={searchInput} 
                        required 
                    />
                    <button type="submit" style={searchBtn}>Search Now</button>
                </form>
            </div>

            {/* --- Results Section --- */}
            <div style={resultsContainer}>
                <h2 style={sectionTitle}>Available Routes ({tickets.length})</h2>
                
                <div style={cardGrid}>
                    {tickets.length > 0 ? (
                        tickets.map((ticket) => (
                            <div key={ticket._id} style={ticketCard}>
                                <div style={cardHeader}>
                                    <span style={vehicleBadge(ticket.vehicleType)}>{ticket.vehicleType}</span>
                                    <h3 style={companyName}>{ticket.companyName}</h3>
                                </div>
                                
                                <div style={routeDetails}>
                                    <p><b>From:</b> {ticket.from}</p>
                                    <p><b>To:</b> {ticket.to}</p>
                                    <p><b>Departure:</b> {ticket.time || '10:00 AM'}</p>
                                </div>

                                <div style={cardFooter}>
                                    <span style={priceTag}>{ticket.price} BDT</span>
                                    <button 
                                        onClick={() => navigate(`/book/${ticket._id}`)} 
                                        style={bookBtn}
                                    >
                                        Select Seats
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p style={{textAlign: 'center', gridColumn: '1/-1', color: '#7f8c8d'}}>
                            No tickets found for this route. Try another search.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Styles ---

const pageContainer = { minHeight: '100vh', backgroundColor: '#f4f7f6' };

const heroSection = {
    height: '400px',
    backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1350&q=80')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    padding: '0 20px'
};

const heroTitle = { fontSize: '2.5rem', marginBottom: '30px', textShadow: '2px 2px 10px rgba(0,0,0,0.5)' };

const searchBox = {
    background: 'white',
    padding: '20px',
    borderRadius: '50px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
    flexWrap: 'wrap',
    justifyContent: 'center'
};

const searchInput = {
    padding: '12px 20px',
    border: '1px solid #ddd',
    borderRadius: '30px',
    outline: 'none',
    fontSize: '16px',
    width: '200px',
    color: '#333',         // লেখার রঙ কালো করার জন্য
    backgroundColor: '#fff' // ব্যাকগ্রাউন্ড সাদা রাখার জন্য
};

const searchBtn = {
    padding: '12px 30px',
    background: '#2ecc71',
    color: 'white',
    border: 'none',
    borderRadius: '30px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '16px'
};

const arrowIcon = { color: '#7f8c8d', fontSize: '20px' };

const resultsContainer = { maxWidth: '1200px', margin: '40px auto', padding: '0 20px' };

const sectionTitle = { borderBottom: '2px solid #2ecc71', display: 'inline-block', paddingBottom: '5px', marginBottom: '30px' };

const cardGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '25px'
};

const ticketCard = {
    background: 'white',
    borderRadius: '15px',
    padding: '20px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    transition: '0.3s',
    border: '1px solid #eee'
};

const cardHeader = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' };

const vehicleBadge = (type) => ({
    background: '#f1c40f',
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold',
    color: '#000'
});

const companyName = { margin: 0, fontSize: '18px', color: '#2c3e50' };

const routeDetails = { fontSize: '14px', color: '#7f8c8d', lineHeight: '0.8' };

const cardFooter = {
    marginTop: '20px',
    paddingTop: '15px',
    borderTop: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
};

const priceTag = { fontSize: '20px', fontWeight: 'bold', color: '#27ae60' };

const bookBtn = {
    padding: '8px 18px',
    background: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
};

export default Search;