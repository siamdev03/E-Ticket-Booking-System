import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const SeatModal = ({ ticket, onClose }) => {
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [isPaying, setIsPaying] = useState(false);

    // Static seat list for simulation
    const allSeats = ["A1", "A2", "B1", "B2", "C1", "C2", "D1", "D2", "E1", "E2"];

    const toggleSeat = (seat) => {
        if (selectedSeats.includes(seat)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seat));
        } else {
            if (selectedSeats.length < 4) {
                setSelectedSeats([...selectedSeats, seat]);
            } else {
                Swal.fire('Limit!', 'Max 4 seats allowed', 'warning');
            }
        }
    };

    const handlePayment = async () => {
        if (selectedSeats.length === 0) return Swal.fire('Error', 'Select a seat!', 'error');

        const userName = localStorage.getItem('userName');
        if (!userName) return Swal.fire('Error', 'Please login first!', 'error');

        const { isConfirmed } = await Swal.fire({
            title: 'Confirm Payment',
            text: `Total: ${selectedSeats.length * ticket.price} BDT`,
            icon: 'info',
            showCancelButton: true,
            confirmButtonText: 'Pay Now'
        });

        if (isConfirmed) {
            setIsPaying(true);
            try {
                const res = await axios.post('http://localhost:3000/api/payment/simulate', {
                    ticketId: ticket._id,
                    seats: selectedSeats,
                    amount: selectedSeats.length * ticket.price,
                    userName: userName
                });

                if (res.data.success) {
                    Swal.fire('Success!', `Ticket Booked. TrxID: ${res.data.booking.transactionId}`, 'success')
                    .then(() => {
                        onClose();
                        window.location.reload();
                    });
                }
            } catch (err) {
                Swal.fire('Error', 'Booking failed!', 'error');
            } finally {
                setIsPaying(false);
            }
        }
    };

    return (
        <div style={modalOverlay}>
            <div style={modalContent}>
                <h3>Select Seats - {ticket.companyName}</h3>
                <div style={seatContainer}>
                    {allSeats.map(seat => {
                        const isBooked = ticket.bookedSeats?.includes(seat);
                        return (
                            <button
                                key={seat}
                                disabled={isBooked}
                                onClick={() => toggleSeat(seat)}
                                style={{
                                    ...seatBtn,
                                    backgroundColor: isBooked ? '#ff4d4d' : (selectedSeats.includes(seat) ? '#2ecc71' : '#fff'),
                                    cursor: isBooked ? 'not-allowed' : 'pointer'
                                }}
                            >
                                {seat}
                            </button>
                        );
                    })}
                </div>
                <div style={{ marginTop: '20px' }}>
                    <p>Selected: {selectedSeats.join(', ') || 'None'}</p>
                    <button onClick={handlePayment} disabled={isPaying} style={payBtn}>
                        {isPaying ? 'Processing...' : 'Confirm & Pay'}
                    </button>
                    <button onClick={onClose} style={{ marginLeft: '10px' }}>Cancel</button>
                </div>
            </div>
        </div>
    );
};

const modalOverlay = { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 };
const modalContent = { background: '#fff', padding: '30px', borderRadius: '10px', textAlign: 'center', width: '350px' };
const seatContainer = { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '20px' };
const seatBtn = { padding: '10px', border: '1px solid #ccc', borderRadius: '5px' };
const payBtn = { padding: '10px 20px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' };

export default SeatModal;