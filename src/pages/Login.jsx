import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import logo from "../assets/logo.png";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    console.log("LOGIN CLICKED");
    navigate("/home");
  };

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <img src={logo} alt="College Logo" className="logo" />

        <div className="app-title">
          <h1 className="app-name">Horizon Connect</h1>
        <p className="subtitle">Connected Officially</p>
      </div>
      </header>

      {/* LOGIN CARD */}
      <div className="container">
        <div className="card">
          <h2 className="card-title">Login</h2>

          <div className="form-group">
            <label className="label">USN / Student ID</label>
            <input
              type="text"
              className="input"
              placeholder="e.g., 1NH20CS001"
            />
          </div>

          <div className="form-group">
            <label className="label">Password</label>
            <input
              type="password"
              className="input"
              placeholder="Enter your DOB (default)"
            />
            <p className="hint">
              Default password is your Date of Birth (DOB)
            </p>
          </div>

          <div className="form-group checkbox-group">
            <input type="checkbox" className="checkbox" />
            <span className="checkbox-label">
              I agree to the{" "}
              <a href="#">Terms & Conditions</a> and{" "}
              <a href="#">Privacy Policy</a>
            </span>
          </div>

          <div className="links">
            <a href="#" className="forgot-link">
              Forgot Password?
            </a>
          </div>

          <button className="btn-primary" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </>
  );
}

export default Login;
