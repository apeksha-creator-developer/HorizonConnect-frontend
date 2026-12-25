// Attendance.jsx
import React from "react";
import "../styles/Attendance.css";
import { FaUserCircle } from "react-icons/fa";

/* ===========================
   Dummy data (no backend/API)
   =========================== */
const studentInfo = {
  name: "Apeksha",
  academicYear: "2025-26",
  overallPercentage: 75.7,
  attended: 265,
  totalClasses: 350,
};

const subjects = [
  { name: "Python", attended: 39, total: 50 },
  { name: "Kannada", attended: 43, total: 55 },
  { name: "Mathematics", attended: 32, total: 50 },
  { name: "Electronics", attended: 28, total: 40 },
  { name: "Physics", attended: 35, total: 50 },
  { name: "AI", attended: 30, total: 45 },
];

/* ===========================
   Helper functions
   =========================== */
const getPercentage = (attended, total) =>
  total > 0 ? parseFloat(((attended / total) * 100).toFixed(1)) : 0;

const getStatus = (percentage) => {
  if (percentage >= 75) return { label: "Good Standing", className: "good" };
  return { label: "At Risk", className: "risk" };
};

const classesNeededFor75 = (attended, total) => {
  // Minimum classes attended required to reach 75%
  const required = Math.ceil(0.75 * total);
  return Math.max(required - attended, 0);
};

/* ===========================
   Reusable components
   =========================== */

// Subject attendance item
const SubjectItem = ({ name, attended, total }) => {
  const percentage = getPercentage(attended, total);
  const status = getStatus(percentage);
  const needMore = classesNeededFor75(attended, total);

  return (
    <div className="subject-item">
      {/* Left block: subject name and classes */}
      <div className="subject-info">
        <h4 className="subject-name">{name}</h4>
        <p className="subject-classes">
          {attended} / {total} classes
        </p>
      </div>

      {/* Middle block: progress bar */}
      <div className="subject-progress">
        <div className="progress-bar">
          <div
            className={`progress-fill ${status.className}`}
            style={{ width: `${percentage}%` }}
            aria-label={`${percentage}%`}
          />
        </div>
        <p className={`status ${status.className}`}>{status.label}</p>
        {status.className === "risk" && needMore > 0 && (
          <p className="at-risk-note">
            Need {needMore} more classes to reach 75%
          </p>
        )}
      </div>

      {/* Right block: percentage */}
      <div className="subject-percentage">
        <span className="percent-text">{percentage}%</span>
      </div>
    </div>
  );
};

// Summary card
const SummaryCard = ({ title, value, tone }) => {
  return (
    <div className={`summary-card ${tone}`}>
      <p className="summary-title">{title}</p>
      <h3 className="summary-value">{value}</h3>
    </div>
  );
};

/* ===========================
   Main Attendance page
   =========================== */
export default function Attendance() {
  // Calculate summary buckets
  const percentages = subjects.map((s) => getPercentage(s.attended, s.total));
  const above75 = percentages.filter((p) => p >= 75).length;
  const between65and75 = percentages.filter((p) => p >= 65 && p < 75).length;
  const below65 = percentages.filter((p) => p < 65).length;
  const totalSubjects = subjects.length;

  return (
    <div className="attendance-page">
      {/* Page container */}
      <div className="container">
        {/* Header card */}
        <section className="header-card card">
          <div className="header-left">
            {/* Circular avatar icon */}
            <FaUserCircle className="avatar" />
            <div className="student-meta">
              <h2 className="student-name">{studentInfo.name}</h2>
              <p className="academic-year">Academic Year: {studentInfo.academicYear}</p>
              <p className="class-summary">
                {studentInfo.attended} / {studentInfo.totalClasses} classes
              </p>
            </div>
          </div>

          <div className="header-right">
            <p className="overall-label">Overall Attendance</p>
            <h1 className="overall-percentage">{studentInfo.overallPercentage}%</h1>
          </div>
        </section>

        {/* Subject-wise list */}
        <section className="subjects-section card">
          <div className="section-header">
            <h3>Subject-wise Attendance</h3>
          </div>
          <div className="subjects-list">
            {subjects.map((subj) => (
              <SubjectItem
                key={subj.name}
                name={subj.name}
                attended={subj.attended}
                total={subj.total}
              />
            ))}
          </div>
        </section>

        {/* Summary grid */}
        <section className="summary-section card">
          <div className="section-header">
            <h3>Attendance Summary</h3>
          </div>
          <div className="summary-grid">
            <SummaryCard title="Above 75%" value={above75} tone="tone-green" />
            <SummaryCard title="65% – 75%" value={between65and75} tone="tone-amber" />
            <SummaryCard title="Below 65%" value={below65} tone="tone-red" />
            <SummaryCard title="Total Subjects" value={totalSubjects} tone="tone-blue" />
          </div>
        </section>
      </div>
    </div>
  );
}