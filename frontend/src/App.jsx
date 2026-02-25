import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Search from './pages/Search'; // Eti-i amader main search/home page
import MyTickets from './pages/MyTickets';
import AdminAddTicket from './pages/AdminAddTicket';
import AdminManageTickets from './pages/AdminManageTickets';
import BookTicket from './pages/BookTicket';
import Payment from './pages/Payment';
import Footer from './components/Footer';
function App() {
  return (
    <Router>
      <Navbar /> 
      
      <div>
        <Routes>
          {/* Main Home Page ekhon Search page-ti hobe */}
          <Route path="/" element={<Search />} />
          
          {/* Login-er jonno alada path */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/my-tickets" element={<MyTickets />} />
          
          {/* Admin Routes */}
          <Route path="/admin/add-ticket" element={<AdminAddTicket />} />
          <Route path="/admin/manage-tickets" element={<AdminManageTickets />} />
          <Route path="/book/:id" element={<BookTicket />} />
          <Route path="/payment" element={<Payment />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;