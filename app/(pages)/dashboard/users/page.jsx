import React from "react";
import "./user.module.css";

export default function DashboardHero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1>
          Welcome back, <span>Sameer 👋</span>
        </h1>
        <p>
          Here’s what’s happening with your dashboard today.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">View Reports</button>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-card">
          <h3>Today’s Overview</h3>

          <div className="stats">
            <div className="stat">
              <h2>1,250</h2>
              <p>Users</p>
            </div>

            <div className="stat">
              <h2>342</h2>
              <p>Enrollments</p>
            </div>

            <div className="stat">
              <h2>₹48,500</h2>
              <p>Revenue</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}