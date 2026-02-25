import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

const Navbar = () => {
    const navigate = useNavigate();
    
    // LocalStorage theke data ana
    const userName = localStorage.getItem('userName');
    const token = localStorage.getItem('token');
    
    // Admin check (Case-sensitive match)
    const isAdmin = userName === 'Admin';

    const handleLogout = () => {
        Swal.fire({
            title: 'Logout?',
            text: "Are you sure you want to log out?",
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#e74c3c',
            cancelButtonColor: '#34495e',
            confirmButtonText: 'Yes, Logout'
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.clear(); // Token o Name muche fela
                navigate('/login');
                window.location.reload(); // State refresh korar jonno
            }
        });
    };

    return (
        <nav style={navStyle}>
            <div style={logoStyle}>
                <Link to="/" style={{ textDecoration: 'none', color: '#fff' }}>
                    TicketMama 🎟️
                </Link>
            </div>

            <ul style={ulStyle}>
                <li><Link to="/" style={linkStyle}>Home</Link></li>

                {/* Jodi user login thake (token check) */}
                {token ? (
                    <>
                        {/* Admin hoile ei menu gulo dekhabe */}
                        {isAdmin ? (
                            <>
                                <li><Link to="/admin/add-ticket" style={linkStyle}>Add Route</Link></li>
                                <li><Link to="/admin/manage-tickets" style={linkStyle}>Manage Routes</Link></li>
                            </>
                        ) : (
                            /* Regular user hoile My Tickets dekhabe */
                            <li><Link to="/my-tickets" style={linkStyle}>My Tickets</Link></li>
                        )}

                        <li style={userGreeting}>Hi, {userName}</li>
                        <li>
                            <button onClick={handleLogout} style={logoutBtn}>Logout</button>
                        </li>
                    </>
                ) : (
                    /* User login na thakle Login/Register dekhabe */
                    <>
                        <li><Link to="/login" style={linkStyle}>Login</Link></li>
                        <li><Link to="/register" style={linkStyle}>Register</Link></li>
                    </>
                )}
            </ul>
        </nav>
    );
};

// --- Styles ---
const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 50px',
    backgroundColor: '#2c3e50',
    color: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
};

const logoStyle = { fontSize: '24px', fontWeight: 'bold' };
const ulStyle = { display: 'flex', listStyle: 'none', alignItems: 'center', gap: '20px', margin: 0 };
const linkStyle = { color: 'white', textDecoration: 'none', fontWeight: '500' };
const userGreeting = { color: '#f1c40f', fontWeight: 'bold', marginLeft: '10px' };

const logoutBtn = {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s'
};

export default Navbar;