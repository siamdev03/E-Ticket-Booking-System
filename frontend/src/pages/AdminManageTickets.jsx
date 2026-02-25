import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const AdminManageTickets = () => {
    const [tickets, setTickets] = useState([]);

    const fetchTickets = async () => {
        try {
            const res = await axios.get('http://localhost:3000/api/tickets/all');
            setTickets(res.data);
        } catch (error) {
            console.error("Error fetching tickets", error);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);

    const handleDelete = async (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "This route will be permanently removed!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#e74c3c',
            cancelButtonColor: '#95a5a6',
            confirmButtonText: 'Yes, Delete'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await axios.delete(`http://localhost:3000/api/tickets/${id}`);
                    Swal.fire('Deleted!', 'Route has been removed.', 'success');
                    fetchTickets();
                } catch (error) {
                    Swal.fire('Error', 'Could not delete the route.', 'error');
                }
            }
        });
    };

    return (
        <div style={backgroundWrapper}>
            <div style={container}>
                <div style={glassHeader}>
                    <h2 style={{ margin: 0 }}>🛠️ Route Management</h2>
                    <p style={{ margin: '5px 0 0 0', opacity: 0.8 }}>Update or remove travel schedules</p>
                </div>

                <div style={tableResponsive}>
                    <table style={tableStyle}>
                        <thead>
                            <tr>
                                <th style={thStyle}>Type</th>
                                <th style={thStyle}>Company</th>
                                <th style={thStyle}>From - To</th>
                                <th style={thStyle}>Fare (BDT)</th>
                                <th style={thStyle}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tickets.map((ticket) => (
                                <tr key={ticket._id} style={trStyle}>
                                    <td style={tdStyle}>
                                        <span style={typeBadge(ticket.vehicleType)}>{ticket.vehicleType}</span>
                                    </td>
                                    <td style={tdStyle}><b>{ticket.companyName}</b></td>
                                    <td style={tdStyle}>{ticket.from} ➔ {ticket.to}</td>
                                    <td style={tdStyle}><span style={priceText}>{ticket.price}৳</span></td>
                                    <td style={tdStyle}>
                                        <button onClick={() => handleDelete(ticket._id)} style={deleteBtn}>
                                            🗑️ Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {tickets.length === 0 && (
                    <div style={emptyState}>No routes found in the database.</div>
                )}
            </div>
        </div>
    );
};

// --- Styles ---

const backgroundWrapper = {
    minHeight: '100vh',
    width: '100%',
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1449156059431-787c5d7139b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80')`,
    backgroundSize: 'cover',
    backgroundAttachment: 'fixed',
    padding: '50px 0'
};

const container = {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '0 20px'
};

const glassHeader = {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    padding: '20px',
    borderRadius: '15px 15px 0 0',
    color: 'white',
    borderBottom: '2px solid rgba(255,255,255,0.1)',
    textAlign: 'center'
};

const tableResponsive = {
    overflowX: 'auto',
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '0 0 15px 15px',
    boxShadow: '0 15px 35px rgba(0,0,0,0.3)'
};

const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    minWidth: '600px'
};

const thStyle = {
    background: '#2c3e50',
    color: 'white',
    padding: '15px',
    textAlign: 'left',
    textTransform: 'uppercase',
    fontSize: '13px'
};

const tdStyle = {
    padding: '15px',
    borderBottom: '1px solid #eee',
    color: '#333'
};

const trStyle = {
    transition: '0.3s'
};

const typeBadge = (type) => ({
    background: type === 'Flight' ? '#3498db' : type === 'Train' ? '#9b59b6' : '#f39c12',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: 'bold'
});

const priceText = {
    fontWeight: 'bold',
    color: '#27ae60'
};

const deleteBtn = {
    background: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600'
};

const emptyState = {
    textAlign: 'center',
    padding: '50px',
    background: '#fff',
    borderRadius: '0 0 15px 15px'
};

export default AdminManageTickets;