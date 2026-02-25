import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        if (e) e.preventDefault(); // Default submit behavior bondho kora
        
        try {
            const res = await axios.post('http://localhost:3000/api/auth/login', { email, password });

            if (res.data.token) {
                // 1. Data Save Kora
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('userName', res.data.userName);

                // 2. Success Alert
                Swal.fire({
                    icon: 'success',
                    title: 'Success!',
                    text: 'Redirecting to Home...',
                    timer: 1000,
                    showConfirmButton: false
                });

                // 3. Absolute Redirection (Direct browser API use kora)
                setTimeout(() => {
                    window.location.replace("/"); // window.location.href thekeo replace beshi powerful
                }, 1100);
            }
        } catch (err) {
            console.error("Login Error:", err);
            Swal.fire({
                icon: 'error',
                title: 'Login Failed',
                text: err.response?.data?.message || 'Check your internet or credentials'
            });
        }
    };

    return (
        <div style={backgroundWrapper}>
            <div style={loginCard}>
                <h2 style={{ color: '#2c3e50' }}>Welcome Back</h2>
                <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>Login to your account</p>
                
                <form onSubmit={handleLogin}>
                    <div style={inputGroup}>
                        <label style={labelStyle}>Email</label>
                        <input 
                            type="email" 
                            placeholder="admin@mail.com" 
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            style={inputStyle} 
                        />
                    </div>
                    <div style={inputGroup}>
                        <label style={labelStyle}>Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••" 
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            style={inputStyle} 
                        />
                    </div>
                    <button type="submit" style={buttonStyle}>Login</button>
                </form>
            </div>
        </div>
    );
};

// --- CSS Styles (Same as before for consistency) ---
const backgroundWrapper = { height: '92vh', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1350&q=80')`, backgroundSize: 'cover', backgroundPosition: 'center' };
const loginCard = { background: 'rgba(255, 255, 255, 0.95)', padding: '40px', borderRadius: '20px', boxShadow: '0 15px 35px rgba(0,0,0,0.2)', width: '350px', textAlign: 'center' };
const inputGroup = { textAlign: 'left', marginBottom: '15px' };
const labelStyle = { fontSize: '14px', fontWeight: 'bold', display: 'block', marginBottom: '5px' };
const inputStyle = { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' };
const buttonStyle = { width: '100%', padding: '12px', backgroundColor: '#27ae60', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' };

export default Login;