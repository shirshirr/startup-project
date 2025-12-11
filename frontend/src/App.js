import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';        // ✅ Add this import
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Investors from './pages/Investors';
import Startups from './pages/Startups';
import Recommendations from './pages/Recommendations';

// Auth
import ProtectedRoute from './auth/ProtectedRoute';

export default function App() {
  return (
    <Router>
      <Routes>

        {/* 🟢 Public Routes */}
        
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route index element={<Home />} />

        {/* 🔒 Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Navbar />
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/investors"
          element={
            <ProtectedRoute>
              <Navbar />
              <Investors />
            </ProtectedRoute>
          }
        />

        <Route
          path="/startups"
          element={
            <ProtectedRoute>
              <Navbar />
              <Startups />
            </ProtectedRoute>
          }
        />

        <Route
          path="/recommendations"
          element={
            <ProtectedRoute>
              <Navbar />
              <Recommendations />
            </ProtectedRoute>
          }
        />

      </Routes>
    </Router>
  );
}

