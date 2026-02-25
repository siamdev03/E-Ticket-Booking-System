import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Previous page (BookTicket) theke data ana
    const { ticket, selectedSeats, totalAmount } = location.state || {};
    const userName = localStorage.getItem('userName');

    const [paymentMethod, setPaymentMethod] = useState('bkash');
    const [transactionId, setTransactionId] = useState('');

    const handlePayment = async (e) => {
        if (e) e.preventDefault();
        
        if (!transactionId) {
            return Swal.fire('Error', 'Transaction ID is required', 'error');
        }

        try {
            const bookingData = {
                ticketId: ticket._id,
                userName: userName,
                seatsBooked: selectedSeats,
                totalAmount: totalAmount,
                paymentMethod: paymentMethod,
                transactionId: transactionId
            };

            // backend port 8000 e request pathano (MacBook er jonno safe port)
            const res = await axios.post('http://localhost:3000/api/bookings/create', bookingData);

            if (res.status === 201 || res.status === 200) {
                Swal.fire({
                    icon: 'success',
                    title: 'Booking Confirmed!',
                    text: 'Ticket has been saved to your account.',
                    timer: 2000,
                    showConfirmButton: false
                });
                setTimeout(() => navigate('/my-tickets'), 2100);
            }
        } catch (err) {
            console.error("Payment Error:", err);
            Swal.fire('Payment Failed', err.response?.data?.message || 'Server connection error', 'error');
        }
    };

    if (!ticket) {
        return <div style={{textAlign:'center', marginTop:'50px'}}>No booking data! Please go back and select seats.</div>;
    }

    return (
        <div style={containerStyle}>
            <div style={paymentCard}>
                <h2 style={{textAlign:'center', color:'#2c3e50'}}>Payment Details</h2>
                <div style={infoBox}>
                    <p><strong>Route:</strong> {ticket.from} to {ticket.to}</p>
                    <p><strong>Seats:</strong> {selectedSeats.join(', ')}</p>
                    <p><strong>Total:</strong> <span style={{color:'#27ae60', fontSize:'20px'}}>{totalAmount} BDT</span></p>
                </div>

                <div style={methodWrapper}>
                    {['bkash', 'nagad', 'rocket'].map(method => (
                        <button 
                            key={method}
                            onClick={() => setPaymentMethod(method)}
                            style={methodBtn(paymentMethod === method, method)}
                        >
                            {method.toUpperCase()}
                        </button>
                    ))}
                </div>

                <form onSubmit={handlePayment} style={{marginTop:'20px'}}>
                    <label style={{display:'block', marginBottom:'5px', fontSize:'14px'}}>Enter {paymentMethod} Transaction ID:</label>
                    <input 
                        type="text" 
                        placeholder="TRX123456"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        required
                        style={inputStyle}
                    />
                    <button type="submit" style={confirmBtn}>Confirm Payment</button>
                </form>
            </div>
        </div>
    );
};

// --- Styles ---
const containerStyle = { display: 'flex', justifyContent: 'center', padding: '40px', background: '#f4f7f6', minHeight: '85vh' };
const paymentCard = { background: '#fff', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 25px rgba(0,0,0,0.1)', width: '380px' };
const infoBox = { background: '#f9f9f9', padding: '15px', borderRadius: '10px', marginBottom: '20px' };
const methodWrapper = { display: 'flex', gap: '10px', justifyContent: 'center' };
const methodBtn = (isActive, method) => ({
    padding: '8px 15px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold',
    background: isActive ? (method === 'bkash' ? '#e2136e' : '#f7941d') : '#ddd',
    color: isActive ? '#fff' : '#333'
});
const inputStyle = { width: '100%', padding: '12px', borderRadius: '5px', border: '1px solid #ddd', boxSizing: 'border-box', marginBottom: '15px' };
const confirmBtn = { width: '100%', padding: '12px', background: '#2ecc71', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };

export default Payment;