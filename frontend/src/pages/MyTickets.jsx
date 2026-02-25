import React, { useEffect, useState } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Swal from 'sweetalert2';

const MyTickets = () => {
    const [bookings, setBookings] = useState([]);
    const userName = localStorage.getItem('userName');

    useEffect(() => {
        const fetchMyTickets = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/api/bookings/${userName}`);
                setBookings(res.data);
            } catch (err) {
                console.error("Failed to fetch tickets");
            }
        };
        if (userName) fetchMyTickets();
    }, [userName]);

    const downloadPDF = (booking) => {
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.text("TicketMama E-Ticket", 105, 20, { align: "center" });

        const tableRows = [
            ["Passenger", booking.userName],
            ["Route", `${booking.ticketId?.from} to ${booking.ticketId?.to}`],
            ["Vehicle", booking.ticketId?.companyName],
            ["Seats", booking.seatsBooked.join(', ')],
            ["Amount", `${booking.totalAmount} BDT`],
            ["TrxID", booking.transactionId]
        ];

        autoTable(doc, {
            startY: 30,
            head: [["Field", "Details"]],
            body: tableRows,
            theme: 'grid'
        });

        doc.save(`Ticket_${booking.transactionId}.pdf`);
    };

    return (
        <div style={backgroundWrapper}>
            <div style={contentOverlay}>
                <h2 style={titleStyle}>🎫 My Travel History</h2>
                {bookings.length === 0 ? (
                    <div style={noDataCard}>
                        <p>You haven't booked any tickets yet.</p>
                    </div>
                ) : (
                    <div style={ticketGrid}>
                        {bookings.map((booking) => (
                            <div key={booking._id} style={ticketCard}>
                                <div style={ticketHeader}>
                                    <span style={badge}>{booking.ticketId?.vehicleType}</span>
                                    <button onClick={() => downloadPDF(booking)} style={pdfBtn}>PDF</button>
                                </div>
                                <div style={ticketBody}>
                                    <h3 style={{margin: '10px 0'}}>{booking.ticketId?.companyName}</h3>
                                    <p><b>From:</b> {booking.ticketId?.from} ➔ {booking.ticketId?.to}</p>
                                    <p><b>Seats:</b> {booking.seatsBooked.join(', ')}</p>
                                    <div style={priceTag}>{booking.totalAmount} BDT</div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

// --- Styles ---

const backgroundWrapper = {
    minHeight: '100vh',
    width: '100%',
    backgroundImage: `linear-gradient(rgba(44, 62, 80, 0.8), rgba(44, 62, 80, 0.8)), url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')`,
    backgroundSize: 'cover',
    backgroundAttachment: 'fixed',
    padding: '40px 0'
};

const contentOverlay = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '0 20px'
};

const titleStyle = {
    color: '#fff',
    textAlign: 'center',
    fontSize: '2rem',
    marginBottom: '30px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
};

const ticketGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '25px'
};

const ticketCard = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s'
};

const ticketHeader = {
    background: '#34495e',
    padding: '12px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
};

const badge = {
    background: '#f1c40f',
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: 'bold'
};

const pdfBtn = {
    background: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '5px 12px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
};

const ticketBody = {
    padding: '20px',
    color: '#333'
};

const priceTag = {
    marginTop: '15px',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#27ae60',
    textAlign: 'right'
};

const noDataCard = {
    background: '#fff',
    padding: '50px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
};

export default MyTickets;