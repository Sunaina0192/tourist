
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import "./index.css";
import App from './App.jsx';
import Navbar from './components/Navbar.jsx';

createRoot(document.getElementById('root')).render(

  <Router>
    <Navbar />
    <App />
  </Router>

)
