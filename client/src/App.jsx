// client/src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProductsPage from "./pages/ProductsPage";
import Chatbot from "./components/Chatbot";
import PickupPage from "./pages/PickupPage";
import DashboardPage from "./pages/DashboardPage";
import AdminPage from "./pages/AdminPage";
import CartPage from "./pages/CartPage";
import VouchersPage from "./pages/VouchersPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { CartProvider } from "./pages/CartContext";

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route
                path="/vouchers"
                element={
                  <ProtectedRoute>
                    <VouchersPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/request-pickup"
                element={
                  <ProtectedRoute>
                    <PickupPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
          <Chatbot />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
