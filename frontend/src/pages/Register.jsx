import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:3000/api/auth/signup', formData);
            
            Swal.fire({
                title: 'Registration Successful!',
                text: 'Your account has been created. Please login.',
                icon: 'success',
                confirmButtonColor: '#28a745',
                confirmButtonText: 'Go to Login'
            }).then((result) => {
                if (result.isConfirmed) navigate('/');
            });
        } catch (err) {
            Swal.fire({
                title: 'Error!',
                text: err.response?.data?.message || "Registration Failed!",
                icon: 'error',
                confirmButtonColor: '#d33'
            });
        }
    };

    return (
        <div style={backgroundWrapper}>
            <div style={glassCardStyle}>
                <h2 style={{ color: '#fff', marginBottom: '10px', fontWeight: 'bold' }}>Join TicketMama</h2>
                <p style={{ color: '#ddd', marginBottom: '25px', fontSize: '14px' }}>Start your journey with us today!</p>
                
                <form onSubmit={handleRegister}>
                    <div style={inputGroup}>
                        <input 
                            name="name" 
                            type="text" 
                            placeholder="Full Name" 
                            onChange={handleChange} 
                            required 
                            style={inputStyle} 
                        />
                    </div>
                    <div style={inputGroup}>
                        <input 
                            name="email" 
                            type="email" 
                            placeholder="Email Address" 
                            onChange={handleChange} 
                            required 
                            style={inputStyle} 
                        />
                    </div>
                    <div style={inputGroup}>
                        <input 
                            name="password" 
                            type="password" 
                            placeholder="Create Password" 
                            onChange={handleChange} 
                            required 
                            style={inputStyle} 
                        />
                    </div>
                    
                    <button type="submit" style={regBtnStyle}>Create Account</button>
                </form>

                <p style={{ marginTop: '20px', color: '#fff', fontSize: '14px' }}>
                    Already have an account? <Link to="/" style={{ color: '#00d1b2', fontWeight: 'bold', textDecoration: 'none' }}>Login here</Link>
                </p>
            </div>
        </div>
    );
};

// --- STYLES ---

const backgroundWrapper = {
    height: '100vh',
    width: '100%',
    // Ekhane ekti shundor bus/train travel image use kora hoyeche
    backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1504150558240-0b4fd8946624?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
};

const glassCardStyle = {
    padding: '40px',
    borderRadius: '20px',
    background: 'rgba(255, 255, 255, 0.1)', // Transparent white
    backdropFilter: 'blur(15px)', // Glass blur effect
    WebkitBackdropFilter: 'blur(15px)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    width: '380px',
    textAlign: 'center'
};

const inputGroup = {
    marginBottom: '15px'
};

const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '10px',
    border: 'none',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    fontSize: '15px',
    outline: 'none',
    boxSizing: 'border-box'
};

const regBtnStyle = {
    width: '100%',
    padding: '14px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '16px',
    marginTop: '10px',
    transition: '0.3s ease'
};

export default Register;