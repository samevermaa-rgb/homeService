import React from "react";
import "./DashboardNavbar.module.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">DashUI</h2>
      </div>

      <div className="navbar-center">
        <input
          type="text"
          placeholder="Search..."
          className="search-bar"
        />
      </div>

      <div className="navbar-right">
        <button className="icon-btn">🔔</button>
        <button className="icon-btn">💬</button>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
          />
          <span>Sameer</span>
        </div>
      </div>
    </nav>
  );
}