import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={footerStyle}>
            <div style={container}>
                {/* 1. Brand Section */}
                <div style={section}>
                    <h2 style={logoText}>Ticket<span>Mama</span></h2>
                    <p style={description}>
                        Reliable and comfortable travel solutions for your next journey. 
                        Book your seats in minutes.
                    </p>
                </div>

                {/* 2. Quick Links Section */}
                <div style={section}>
                    <h4 style={heading}>Quick Links</h4>
                    <ul style={list}>
                        <li><Link to="/" style={link}>Home</Link></li>
                        <li><Link to="/search" style={link}>Search Tickets</Link></li>
                        <li><Link to="/my-tickets" style={link}>My Bookings</Link></li>
                        <li><Link to="/about" style={link}>About Us</Link></li>
                    </ul>
                </div>

                {/* 3. Contact Info Section */}
                <div style={section}>
                    <h4 style={heading}>Contact Us</h4>
                    <p style={contactText}>📍 Mymensingh, Bangladesh</p>
                    <p style={contactText}>📞 +880 1234 567890</p>
                    <p style={contactText}>✉️ support@busticket.com</p>
                </div>
            </div>

            {/* Bottom Copyright Section */}
            <div style={bottomBar}>
                <p>&copy; {currentYear} Ticket System. All Rights Reserved.</p>
                <div style={socialIcons}>
                    <span style={icon}>FB</span>
                    <span style={icon}>IG</span>
                    <span style={icon}>TW</span>
                </div>
            </div>
        </footer>
    );
};

// --- Styles ---
const footerStyle = {
    backgroundColor: '#2c3e50',
    color: '#ecf0f1',
    padding: '50px 0 20px 0',
    marginTop: 'auto', // Ensures it stays at bottom if content is short
};

const container = {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
};

const section = {
    flex: '1',
    minWidth: '250px',
    marginBottom: '30px',
};

const logoText = {
    fontSize: '24px',
    marginBottom: '15px',
    color: '#fff',
};

const description = {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#bdc3c7',
    maxWidth: '300px',
};

const heading = {
    fontSize: '18px',
    marginBottom: '20px',
    borderBottom: '2px solid #3498db',
    display: 'inline-block',
    paddingBottom: '5px',
};

const list = {
    listStyle: 'none',
    padding: 0,
};

const link = {
    textDecoration: 'none',
    color: '#bdc3c7',
    fontSize: '14px',
    display: 'block',
    marginBottom: '10px',
    transition: 'color 0.3s',
};

const contactText = {
    fontSize: '14px',
    marginBottom: '10px',
    color: '#bdc3c7',
};

const bottomBar = {
    textAlign: 'center',
    borderTop: '1px solid #34495e',
    marginTop: '30px',
    paddingTop: '20px',
    fontSize: '14px',
    color: '#7f8c8d',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
};

const socialIcons = {
    display: 'flex',
    gap: '15px',
    marginTop: '10px',
};

const icon = {
    cursor: 'pointer',
    color: '#3498db',
    fontWeight: 'bold',
};

export default Footer;