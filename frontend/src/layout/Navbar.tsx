import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">MyLogo</div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/foodle" className="navbar-btn">Foodle</Link></li>
        <li><Link to="/imgGuess" className="navbar-btn">Image Guesser</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
