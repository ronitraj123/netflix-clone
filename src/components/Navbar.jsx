import React from "react";
import logo from "../assets/images/logo.svg";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo navigates back home */}
      <Link to="/">
        <img src={logo} alt="Netflix Logo" className="logo" />
      </Link>

      <div className="nav-buttons">
        <button className="btn">English</button>

        <button className="btn btn-red-sm">Sign In</button>

        <Link to="/browse" className="link-btn">
          <button className="btn btn-red-sm">Browse</button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

