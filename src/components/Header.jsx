import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <div className="navbar">
      <div className="nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
      <div className="signup">
        <NavLink to="/signup">Sign Up</NavLink>
      </div>
    </div>
  );
}

export default Header;
