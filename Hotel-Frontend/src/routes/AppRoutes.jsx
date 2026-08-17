import React from 'react';
import { Routes, Route } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';

import Home from '../pages/home';
import Hotels from '../pages/hotels';
import HotelDetails from '../pages/hotelsDetails';
import Rooms from '../pages/rooms';
import RoomDetails from '../pages/roomsDetails';
import Offers from '../pages/offers';
import OfferDetails from '../pages/offersDetails';
import About from '../pages/About';
import Contact from '../pages/contact';
import Checkout from '../pages/checking';
import PaymentSuccess from '../pages/paymentSuccess';
import NotFound from '../pages/notfound';
import Login from '../pages/login';
import Register from '../pages/register';
import Account from '../pages/account';
import PrivateRoute from './PrivateRoute';
import ForgotPassword from '../pages/ForgotPassword';
import ResetPassword from '../pages/ResetPassword';

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public Routes with MainLayout (Navbar/Footer) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:id" element={<HotelDetails />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/:id" element={<RoomDetails />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/offers/:id" element={<OfferDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
        {/* Checkout & Payment */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<PaymentSuccess />} />

        {/* Private Account Route */}
        <Route element={<PrivateRoute />}>
          <Route path="/account" element={<Account />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
