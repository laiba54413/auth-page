import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Navbar from './components/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container mt-5">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <div className="text-center py-5">
                <h1 className="display-4 mb-4">Welcome to auth-my-web</h1>
                <p className="lead text-secondary mb-5">
                  Securely login or register to access your personalized dashboard.
                </p>
                <div>
                  <a href="/login" className="btn btn-primary btn-lg mx-2 shadow-sm">
                    Login
                  </a>
                  <a href="/register" className="btn btn-outline-primary btn-lg mx-2 shadow-sm">
                    Register
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
