// src/pages/Timetable.jsx
import React, { useState } from "react";
import "../styles/Timetable.css";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const TIMETABLE = { 
  Monday: [
    { time: "09:00–09:55", text: "25MAT11", type: "theory" },
    { time: "09:55–10:50", text: "25PHY12", type: "theory-alt" },
    { time: "10:50–11:00", text: "BREAK", type: "break" },
    { time: "11:00–12:00", text: "25ETC15*", type: "theory" },
    { time: "12:00–13:00", text: "LUNCH", type: "lunch" },
    { time: "13:00–14:00", text: "25ESC131", type: "theory-orange" },
    { time: "14:00–15:00", text: "25KSK17 / 25KBK17", type: "theory-pink" },
    { time: "15:00–15:55", text: "SPORTS", type: "activity" }
  ],
  Tuesday: [
    { time: "09:00–10:50", text: "A1: 25PHY12 | A2: 25PLC141", type: "lab" },
    { time: "10:50–11:00", text: "BREAK", type: "break" },
    { time: "11:00–12:00", text: "25PHY12", type: "theory-alt" },
    { time: "12:00–13:00", text: "LUNCH", type: "lunch" },
    { time: "13:00–14:00", text: "25MAT11", type: "theory" },
    { time: "14:00–15:00", text: "25ESC131", type: "theory-orange" },
    { time: "15:00–15:55", text: "25PLC141", type: "theory" },
    { time: "15:55–16:50", text: "MENTORING", type: "activity" }
  ],
  Wednesday: [
    { time: "09:00–09:55", text: "25PHY12", type: "theory-alt" },
    { time: "09:55–10:50", text: "25ETC15*", type: "theory" },
    { time: "10:50–11:00", text: "BREAK", type: "break" },
    { time: "11:00–12:00", text: "25ESC131", type: "theory-orange" },
    { time: "12:00–13:00", text: "LUNCH", type: "lunch" },
    { time: "13:00–14:00", text: "25PLC141", type: "theory" },
    { time: "14:00–15:00", text: "25MAT11", type: "theory" },
    { time: "15:00–15:55", text: "UHV", type: "theory-yellow" },
    { time: "15:55–16:50", text: "CO-CURRICULAR", type: "activity" }
  ],
  Thursday: [
    { time: "09:00–09:55", text: "25ETC15*", type: "theory" },
    { time: "09:55–10:50", text: "25MAT11", type: "theory" },
    { time: "10:50–11:00", text: "BREAK", type: "break" },
    { time: "11:00–12:00", text: "25PHY12", type: "theory-alt" },
    { time: "12:00–13:00", text: "LUNCH", type: "lunch" },
    { time: "13:00–14:00", text: "25KSK17 / 25KBK17", type: "theory-pink" },
    { time: "14:00–15:00", text: "25ESC131", type: "theory-orange" },
    { time: "15:00–15:55", text: "25PLC141", type: "theory" },
    { time: "15:55–16:50", text: "LIBRARY", type: "activity" }
  ],
  Friday: [
    { time: "09:00–09:55", text: "25PLC141", type: "theory" },
    { time: "09:55–10:50", text: "25ETC15*", type: "theory" },
    { time: "10:50–11:00", text: "BREAK", type: "break" },
    { time: "11:00–12:00", text: "25MAT11", type: "theory" },
    { time: "12:00–13:00", text: "LUNCH", type: "lunch" },
    { time: "13:00–14:50", text: "A1: 25PLC141 | A2: 25PHY12", type: "lab" },
    { time: "14:50–16:50", text: "IPL", type: "activity" },
  ],
};

export default function Timetable() {
  const [day, setDay] = useState("Friday");
  return (
    <div className="tt-bg">
      <div className="tt-page">
        <div className="tt-card">

          <div className="tt-header">
            <h1>Physics Cycle Timetable</h1>
            <p>Section A • Semester I • Odd Sem 2025–26</p>
            <p>Room C-322 • W.E.F 15 Sep 2025</p>
          </div>

          <div className="tt-tabs">
            {DAYS.map(d => (
              <button
                key={d}
                className={`tab ${day === d ? "active" : ""}`}
                onClick={() => setDay(d)}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="tt-list">
            {TIMETABLE[day].map((p, i) => (
              <div key={i} className={`period ${p.type}`}>
                <span className="time">{p.time}</span>
                <span className="text">{p.text}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
