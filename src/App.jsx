
import { Route, Routes } from "react-router-dom";
import LoginForm from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";
import Home from "./components/Home.jsx";
import './App.css';
import Contact from "./components/Contact.jsx";
import Gallery from "./components/Gallery.jsx";
import About from "./components/About.jsx";
import Destination from "./components/Destination.jsx";


function App() {  
  return (
    <>
      <div className="container">
        <Routes>
          
          <Route path="/" element={<Home />} />
          <Route path="/Destination" element={<Destination />} />
          <Route path="/about" element={<About/>} />
          <Route path="/gallery" element={<Gallery/>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
