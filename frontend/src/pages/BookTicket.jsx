import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

const BookTicket = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [ticket, setTicket] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const userName = localStorage.getItem('userName');

    // বাসের সিট লিস্ট (A1-A4, B1-B4...)
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const cols = [1, 2, 3, 4];

    useEffect(() => {
        const fetchTicket = async () => {
            const res = await axios.get(`http://localhost:3000/api/tickets/${id}`);
            setTicket(res.data);
        };
        fetchTicket();
    }, [id]);

    const toggleSeat = (seat) => {
        if (selectedSeats.includes(seat)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seat));
        } else {
            if (selectedSeats.length < 4) { // সর্বোচ্চ ৪টি সিট বুকিং লিমিট
                setSelectedSeats([...selectedSeats, seat]);
            } else {
                Swal.fire('Limit Exceeded', 'You can select maximum 4 seats', 'warning');
            }
        }
    };

    const handleConfirmBooking = () => {
        if (selectedSeats.length === 0) {
            return Swal.fire('No Seats Selected', 'Please select at least one seat', 'error');
        }
        // এখানে পেমেন্ট বা বুকিং এপিআই কল হবে
        navigate('/payment', { state: { ticket, selectedSeats, totalAmount: selectedSeats.length * ticket.price } });
    };

    if (!ticket) return <div style={{textAlign: 'center', marginTop: '50px'}}>Loading...</div>;

    return (
        <div style={container}>
            <h2 style={{textAlign: 'center', marginBottom: '30px'}}>Select Your Seats - {ticket.companyName}</h2>
            
            <div style={bookingWrapper}>
                {/* --- Left Side: Seat Layout --- */}
                <div style={seatLayoutCard}>
                    <div style={driverSide}>Steering ☸️</div>
                    <div style={busGrid}>
                        {rows.map(row => (
                            <div key={row} style={rowStyle}>
                                {cols.map(col => {
                                    const seatId = `${row}${col}`;
                                    const isSelected = selectedSeats.includes(seatId);
                                    return (
                                        <div 
                                            key={seatId} 
                                            onClick={() => toggleSeat(seatId)}
                                            style={seatStyle(isSelected, col === 2)}
                                        >
                                            {seatId}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- Right Side: Booking Summary --- */}
                <div style={summaryCard}>
                    <h3>Booking Summary</h3>
                    <hr />
                    <p><b>Route:</b> {ticket.from} ➔ {ticket.to}</p>
                    <p><b>Fare:</b> {ticket.price} BDT / seat</p>
                    <p><b>Selected Seats:</b> {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</p>
                    <h2 style={{color: '#27ae60'}}>Total: {selectedSeats.length * ticket.price} BDT</h2>
                    
                    <button 
                        onClick={handleConfirmBooking} 
                        style={confirmBtn}
                        disabled={selectedSeats.length === 0}
                    >
                        Proceed to Payment
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Styles ---

const container = { maxWidth: '1000px', margin: '40px auto', padding: '20px' };

const bookingWrapper = { display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center' };

const seatLayoutCard = {
    background: '#ecf0f1',
    padding: '30px',
    borderRadius: '20px',
    border: '4px solid #bdc3c7',
    width: '320px'
};

const driverSide = { textAlign: 'right', marginBottom: '20px', fontWeight: 'bold', fontSize: '18px' };

const busGrid = { display: 'flex', flexDirection: 'column', gap: '15px' };

const rowStyle = { display: 'flex', gap: '10px' };

const seatStyle = (isSelected, isAisle) => ({
    width: '50px',
    height: '50px',
    background: isSelected ? '#2ecc71' : '#fff',
    border: '2px solid #34495e',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    marginRight: isAisle ? '30px' : '0px', // মাঝখানে গলি (Aisle) তৈরির জন্য
    transition: '0.2s',
    boxShadow: isSelected ? '0 0 10px rgba(46, 204, 113, 0.5)' : 'none'
});

const summaryCard = {
    flex: '1',
    minWidth: '300px',
    background: '#fff',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    height: 'fit-content'
};

const confirmBtn = {
    width: '100%',
    padding: '15px',
    background: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '20px',
    opacity: (props) => props.disabled ? 0.5 : 1
};

export default BookTicket;