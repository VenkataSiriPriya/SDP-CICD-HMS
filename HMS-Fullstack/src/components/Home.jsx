import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-box">
        <h1 className="home-title">Welcome to Hospital Management System</h1>
        <p className="home-subtitle">
          Manage patients, doctors, and staff efficiently with our modern
          hospital management solution.
        </p>
        <div className="home-buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">Learn More</button>
        </div>
      </div>
    </div>
  );
}
