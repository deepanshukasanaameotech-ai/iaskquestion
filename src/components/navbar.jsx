import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li className={`navbar-item ${location.pathname === "/" ? "active" : ""}`}>
          <Link to="/">Easy Level</Link>
        </li>
       
        <li className={`navbar-item ${location.pathname === "/tough" ? "active" : ""}`}>
          <Link to="/tough">Tough Level</Link>
        </li>
        <li className={`navbar-item ${location.pathname === "/indianmemes" ? "active" : ""}`}>
          <Link to="/indianmemes">Indian Memes</Link>
        </li>

       

        <li className={`navbar-item ${location.pathname === "/fashion" ? "active" : ""}`}>
          <Link to="/fashion">Fashion</Link>
        </li>

        <li className={`navbar-item ${location.pathname === "/sports" ? "active" : ""}`}>
          <Link to="/sports">Sports</Link>
        </li>

        <li className={`navbar-item ${location.pathname === "/gaming" ? "active" : ""}`}>
          <Link to="/gaming">Gaming</Link>
        </li>

         <li className={`navbar-item ${location.pathname === "/tv" ? "active" : ""}`}>
          <Link to="/tvshows">Tv</Link>
        </li>

         <li className={`navbar-item ${location.pathname === "/lifestyle" ? "active" : ""}`}>
          <Link to="/lifestyle">LifeStyle</Link>
        </li>


      </ul>
    </nav>
  );
}
