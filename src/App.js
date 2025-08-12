// import 'bootswatch/dist/darkly/bootstrap.min.css'; // ✅ correct

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import AboutUs from './components/Aboutus';
import ContactUs from './components/Contactus';
import UserLogin from './components/Userlogin';
import ForgotPasswordUser from './components/ForgotPasswordUser';
import ForgotPasswordAdmin from './components/ForgotPasswordAdmin';
import UserDashboard from './components/UserDashboard';
import BookCar from './components/BookCars';
import ReturnCar from './components/ReturnCar';
import Register from './components/Register';
import AdminLg from './components/AdminLg';
import AdminDashboard from './components/AdminDashboard';
import PaymentSummary from './components/PaymentSummary';
import CarSelection3D from './components/CarSelection3D';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/forgot-password/user" element={<ForgotPasswordUser />} />
        <Route path="/forgot-password/admin" element={<ForgotPasswordAdmin />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/book-car" element={<BookCar />} />
        <Route path="/return-car" element={<ReturnCar />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLg />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/booking" element={<BookCar />} />
        <Route path="/payment-summary" element={<PaymentSummary />} />
        <Route path="/car-selection-3d" element={<CarSelection3D />} />

      </Routes>
    </Router>
  );
}

export default App;
