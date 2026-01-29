import react from 'react'
import {NavLink} from "react-router-dom"
import Home from "./Home.jsx";
import Destination from "./Destination.jsx";
import Gallery from "./Gallery.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Login from "./Login.jsx";
import Signup from "./Signup.jsx";
import Hamburger from './Hamburger.jsx';

function Navbar() {
  
  return (
    <>
      <div className="header">
        <div className="main-page"></div>
          <div className="links">
            <NavLink to='/' className={({ isActive }) => (isActive ? "nav-link-active":"")} element ={<Home />}>Home</NavLink>
            <NavLink to='/Destination' className={({ isActive }) => (isActive ? "nav-link-active":"")} element ={<Destination />}>Destination</NavLink>
            <NavLink to='/Gallery' className={({ isActive }) => (isActive ? "nav-link-active":"")} element ={<Gallery />}>Gallery</NavLink>
            <NavLink to='/About' className={({ isActive }) => (isActive ? "nav-link-active":"")} element ={<About />}>About</NavLink>
            <NavLink to='/Contact' className={({ isActive }) => (isActive ? "nav-link-active":"")} element ={<Contact />}>Contact Us</NavLink>
            <NavLink to='/Login' className={({ isActive }) => (isActive ? "nav-link-active":"")} element ={<Login />}>Login</NavLink>
            <NavLink to='/Signup' className={({ isActive }) => (isActive ? "nav-link-active":"")} element ={<Signup />}>Signup</NavLink>
             
             </div>
            <div className='hamburger'> 
            <Hamburger/>
            </div>
       
      </div>
      
    </>
  )
}

export default Navbar
