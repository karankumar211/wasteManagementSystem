import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Public / Shared Pages
import Home from "./components/Home.jsx";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import Ecommerce from "./modules/ecommerce/Ecommerce.jsx";

// Phase 1: User Pages
import UserDashboard from "./modules/user/UserDashboard.jsx";
import UserProfile from "./modules/user/UserProfile.jsx";
import SchedulePickup from "./modules/user/SchedulePickup.jsx";

// Phase 2: Admin Pages
import AdminDashboard from "./modules/admin/AdminDashboard.jsx";
import AdminOrders from "./modules/admin/AdminOrders.jsx";
import AdminTrackPickups from "./modules/admin/AdminTrackPickups.jsx";

// Phase 3: Pickup Person Pages
import PickupDashboard from "./modules/pickup/PickupDashboard.jsx";
import PreviousRides from "./modules/pickup/PreviousRides.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Ecommerce />} />
        {/* User Routes */}
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/profile" element={<UserProfile />} />
        <Route path="/user/schedule-pickup" element={<SchedulePickup />} />
        <Route path="/user/ecommerce" element={<Ecommerce />} />
        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/track-pickups" element={<AdminTrackPickups />} />
        {/* Pickup Person Routes */}
        <Route path="/pickup/dashboard" element={<PickupDashboard />} />
        <Route path="/pickup/previous-rides" element={<PreviousRides />} />
      </Routes>
    </Router>
  );
};

export default App;
