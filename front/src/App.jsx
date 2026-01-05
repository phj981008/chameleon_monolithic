import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/production" element={<Dashboard />} /> {/* Placeholder */}
          <Route path="/quality" element={<Dashboard />} /> {/* Placeholder */}
          <Route path="/inventory" element={<Dashboard />} /> {/* Placeholder */}
          <Route path="/reports" element={<Dashboard />} /> {/* Placeholder */}
          <Route path="/settings" element={<Dashboard />} /> {/* Placeholder */}
        </Route>

        {/* Redirect all other routes to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
