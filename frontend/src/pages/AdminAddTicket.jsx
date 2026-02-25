import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const AdminAddTicket = () => {
    const [ticketData, setTicketData] = useState({
        vehicleType: 'Bus',
        companyName: '',
        from: '',
        to: '',
        departureTime: '',
        arrivalTime: '', // Database e required thakle eti lagbei
        price: '',
        classType: 'Economy',
        totalSeats: 40
    });

    const handleChange = (e) => {
        setTicketData({ ...ticketData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            
            const res = await axios.post('http://localhost:3000/api/tickets/add', ticketData);
            
            if (res.status === 201 || res.status === 200) {
                Swal.fire('Success', 'New Ticket/Route Added!', 'success');
                setTicketData({ 
                    vehicleType: 'Bus', companyName: '', from: '', to: '', 
                    departureTime: '', arrivalTime: '', price: '', 
                    classType: 'Economy', totalSeats: 40 
                });
            }
        } catch (err) {
            // Console-e check korun backend theke ki error message ashche
            console.error("Backend Error:", err.response?.data);
            Swal.fire('Error', err.response?.data?.message || 'Failed to add ticket', 'error');
        }
    };

    return (
        <div style={formContainer}>
            <h2 style={{ textAlign: 'center', color: '#2c3e50' }}>🚀 Admin: Add New Route</h2>
            <form onSubmit={handleSubmit} style={gridForm}>
                <div style={inputGroup}>
                    <label style={labelStyle}>Vehicle Type</label>
                    <select name="vehicleType" onChange={handleChange} value={ticketData.vehicleType} style={inputStyle}>
                        <option value="Bus">Bus</option>
                        <option value="Train">Train</option>
                        <option value="Flight">Flight</option>
                    </select>
                </div>

                <div style={inputGroup}>
                    <label style={labelStyle}>Company Name</label>
                    <input name="companyName" placeholder="e.g. Green Line" onChange={handleChange} value={ticketData.companyName} required style={inputStyle} />
                </div>

                <div style={inputGroup}>
                    <label style={labelStyle}>From</label>
                    <input name="from" placeholder="Departure City" onChange={handleChange} value={ticketData.from} required style={inputStyle} />
                </div>

                <div style={inputGroup}>
                    <label style={labelStyle}>To</label>
                    <input name="to" placeholder="Destination City" onChange={handleChange} value={ticketData.to} required style={inputStyle} />
                </div>

                <div style={inputGroup}>
                    <label style={labelStyle}>Departure Time</label>
                    <input name="departureTime" type="datetime-local" onChange={handleChange} value={ticketData.departureTime} required style={inputStyle} />
                </div>

                <div style={inputGroup}>
                    <label style={labelStyle}>Arrival Time</label>
                    <input name="arrivalTime" type="datetime-local" onChange={handleChange} value={ticketData.arrivalTime} required style={inputStyle} />
                </div>

                <div style={inputGroup}>
                    <label style={labelStyle}>Price (BDT)</label>
                    <input name="price" type="number" placeholder="Ticket Price" onChange={handleChange} value={ticketData.price} required style={inputStyle} />
                </div>

                <div style={inputGroup}>
                    <label style={labelStyle}>Class</label>
                    <select name="classType" onChange={handleChange} value={ticketData.classType} style={inputStyle}>
                        <option value="Economy">Economy</option>
                        <option value="Business">Business</option>
                        <option value="AC">AC</option>
                        <option value="Non-AC">Non-AC</option>
                    </select>
                </div>

                <button type="submit" style={submitBtn}>Add Route</button>
            </form>
        </div>
    );
};

// --- Styles ---
const formContainer = { maxWidth: '700px', margin: '50px auto', padding: '30px', background: '#fff', borderRadius: '15px', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' };
const gridForm = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '5px' };
const labelStyle = { fontSize: '14px', fontWeight: '600', color: '#555' };
const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' };
const submitBtn = { gridColumn: 'span 2', padding: '14px', background: '#007bff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', marginTop: '10px' };

export default AdminAddTicket;