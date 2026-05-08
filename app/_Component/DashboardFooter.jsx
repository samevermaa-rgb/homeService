import React from "react";
import "./DasboardFooter.module.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <h3>DashUI</h3>
        <p>© 2026 All rights reserved.</p>
      </div>

      <div className="footer-center">
        <a href="#">Dashboard</a>
        <a href="#">Reports</a>
        <a href="#">Analytics</a>
        <a href="#">Settings</a>
      </div>

      <div className="footer-right">
        <span>Made with ❤️</span>
      </div>
    </footer>
  );
}