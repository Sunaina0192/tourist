import React, { useState } from 'react'
import {NavLink} from "react-router-dom"
import Home from './Home.jsx'
import Destination from "./Destination";
import About from "./About.jsx";
import Gallery from "./Gallery.jsx";
import Contact from "./Contact.jsx";
import Signup from "./Signup.jsx";
import LoginForm from "./Login.jsx";

function Hamburger() {
  const [isOpen, setIsOpen]= useState(false);

  const togglemenu= ()=>{ 
    setIsOpen(!isOpen);
  }

  return (
   <>
      <div className= {`hamburger ${isOpen ? 'open' : ''}`}onClick={togglemenu}>
        <div className="line line1"></div>
        <div className="line line2"></div>
        <div className="line line3"></div>
   
    
    <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
      <NavLink to ='/'  className={({ isActive }) => (isActive ? "nav-link-active":"")} element={<Home/>}>Home</NavLink>
      <NavLink to ='/Destination'  className={({ isActive }) => (isActive ? "nav-link-active":"")} element={<Destination/>} >Destination</NavLink>
      <NavLink to ='/About'  className={({ isActive }) => (isActive ? "nav-link-active":"")} element={<About/>}>About</NavLink>
      <NavLink to ='/Gallery'  className={({ isActive }) => (isActive ? "nav-link-active":"")} element={<Gallery/>}>Gallery</NavLink>
      <NavLink to ='/Contact'  className={({ isActive }) => (isActive ? "nav-link-active":"")} element={<Contact/>}>Contact</NavLink>
      <NavLink to ='/Login'  className={({ isActive }) => (isActive ? "nav-link-active":"")} element={<LoginForm/>}>Login</NavLink>
      <NavLink to ='/Signup' className={({ isActive }) => (isActive ? "nav-link-active":"")} element={<Signup/>}>Signup</NavLink>
    </nav>
    </div>
    </>
  )
}

export default Hamburger
