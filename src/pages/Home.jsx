// Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./../styles/Home.css"; // Import CSS
import { FaUserCircle, FaCalendarAlt, FaBullhorn, FaTable, FaClipboardList, FaChartBar, FaComments, FaHome, FaUser, FaBell, FaCog } from "react-icons/fa";

function Home() {
  const navigate =useNavigate();
  return (
    <div className="home-container">
      {/* HEADER SECTION */}
      <header className="header">
        <div className="header-text">
          <h2>Hi, Apeksha 👋</h2>
          <p>Department: Computer Science</p>
          <p>Year: 1st Year</p>
          <p>USN: 1NH20CS001</p>
        </div>
        {/* Dummy profile avatar */}
        <FaUserCircle className="avatar" />
      </header>

      {/* ACADEMIC OVERVIEW CARDS */}
      <section className="overview">
        <div
          className="card"
          onClick={() => navigate("/attendance")}
          style={{ cursor: "pointer" , zIndex: 10, position: "relative", }}
        >
          <h3>Attendance</h3>
          <p className="value">87%</p>
          <div className="progress-bar">
           <div className="progress" style={{ width: "87%" }}></div>
           </div>
        </div>

        <div
          className="card"
          onClick={() => navigate("/todo")}
          style={{ cursor: "pointer", zIndex: 10, position: "relative", }}
        >
          <h3>TO-DO</h3>
          <p className="value">2 Tasks Pending</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: "89%" }}></div>
          </div>
        </div>
      </section>

      {/* FEATURE CARDS GRID */}
      <section className="features">
        {/* Row 1 */}
        <div className="feature-card"
        onClick={() => navigate("/events")}
        style={{ cursor: "pointer" }}
        >
          <FaCalendarAlt className="icon" />
          <h4>Events</h4>
          <p>Upcoming fests & workshops</p>
        </div>

        <div
          className="feature-card badge-card"
          onClick={() => navigate("/announcements")}
        >
          <FaBullhorn className="icon" />
          <h4>Announcements</h4>
          <p>Important notices</p>
          <span className="badge">3</span>
        </div>

        <div 
          className="feature-card"
          onClick={() => navigate("/timetable")}
          style={{ cursor: "pointer" }}
        >
          <FaTable className="icon" />
          <h4>Timetable</h4>
          <p>Your class schedule</p>
        </div>

        {/* Row 2 */}
        <div
          className="feature-card"
          onClick={() => navigate("/resources")}
          style={{ cursor: "pointer" }}
        >
          <FaClipboardList className="icon" />
          <h4>Resources</h4>
          <p>Subject-wise details</p>
        </div>

        <div
         className="feature-card"
         onClick={() => navigate("/results")}
         style={{ cursor: "pointer" }}
        >
          <FaChartBar className="icon" />
          <h4>Results</h4>
          <p>Exam performance</p>
        </div>

        <div
         className="feature-card"
         onClick={() => navigate("/chat")}
         style={{ cursor: "pointer" }}
        >
          <FaComments className="icon" />
          <h4>Chat</h4>
          <p>Messages & groups</p>
        </div>
      </section>

      {/* BOTTOM NAVIGATION BAR */}
      <nav className="bottom-nav">
        <div className="nav-item"
      onClick={() => navigate("/home")}>
          <FaHome className="nav-icon" />
          <span>Home</span>
        </div>
        <div className="nav-item"
      onClick={() => navigate("/profile")}>
          <FaUser className="nav-icon" />
          <span>Profile</span>
        </div>
        <div className="nav-item"
      onClick={() => navigate("/alerts")}>
          <FaBell className="nav-icon" />
          <span>Alerts</span>
        </div>
        <div className="nav-item"
      onClick={() => navigate("/settings")}>
          <FaCog className="nav-icon" />
          <span>Settings</span>
        </div>
      </nav>
    </div>
  );
}

export default Home;