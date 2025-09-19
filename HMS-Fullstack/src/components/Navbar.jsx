import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa"; // profile icon
import "./Navbar.css";

export default function Navbar() {
  const [role, setRole] = useState(null); // "admin" | "doctor" | null
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");
    const storedDoctor = localStorage.getItem("doctor");

    if (storedAdmin) {
      setRole("admin");
      setUser(JSON.parse(storedAdmin));
    } else if (storedDoctor) {
      setRole("doctor");
      setUser(JSON.parse(storedDoctor));
    } else {
      setRole(null);
      setUser(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("doctor");
    setRole(null);
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h1 className="navbar-logo">Hospital Management System</h1>

      <ul className="navbar-links">
        {role === "admin" ? (
          <>
            <li>
              <Link to="/admin-home">Dashboard</Link>
            </li>
            <li>
              <Link to="/manage-doctors">Manage Doctors</Link>
            </li>
            <li>
              <Link to="/manage-patients">Manage Patients</Link>
            </li>
          </>
        ) : role === "doctor" ? (
          <>
            <li>
              <Link to="/doctor-home">Dashboard</Link>
            </li>
            <li>
              <Link to="/appointments">Appointments</Link>
            </li>
            <li>
              <Link to="/patients">My Patients</Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/doctors">Doctors</Link>
            </li>
            <li>
              <Link to="/patients">Patients</Link>
            </li>
            <li>
              <Link to="/login">Login</Link>
            </li>
          </>
        )}
      </ul>

      {/* Profile section */}
      {user && (
        <div className="navbar-profile">
          <FaUserCircle size={28} className="profile-icon" />
          <span className="profile-name">{user.username || user.name || "User"}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
