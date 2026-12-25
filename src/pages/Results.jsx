import React from "react";
import "../styles/Results.css";

export default function Results() {
  return (
    <div className="results-page">
      <div className="results-container">

        {/* Header */}
        <div className="results-header">
          <h1>First Year Result - Semester 1</h1>
          <p>Academic Year 2024-2025</p>
        </div>

        {/* Student Info */}
        <div className="student-info">
          <Info label="Student Name" value="Apeksha B" />
          <Info label="Roll Number" value="A-48" />
          <Info label="Department" value="Computer Science & Engineering" />
          <Info label="Year / Semester" value="1st Year / Sem 1" />
        </div>

        {/* Table */}
        <div className="results-table-section">
          <h2>Subject-wise Performance</h2>

          <table className="results-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Marks Obtained</th>
                <th>Maximum Marks</th>
                <th>Percentage</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              <Row subject="Kannada" marks="50" percent="100%" grade="O" />
              <Row subject="Python Programming" marks="49" percent="98%" grade="O" />
              <Row subject="Mathematics" marks="48" percent="96%" grade="O" />
              <Row subject="Artificial Intelligence" marks="47" percent="94%" grade="O" />
              <Row subject="Electronics" marks="45" percent="90%" grade="O" />
              <Row subject="Physics" marks="42" percent="84%" grade="A+" />
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="summary-section">
          <Summary title="Total Marks" value="281 / 300" />
          <Summary title="Percentage" value="93.67%" />
          <Summary title="CGPA" value="9.62" />
        </div>

        {/* Status */}
        <div className="status-section">
          <span className="status-badge">✔ PASSED WITH DISTINCTION</span>
        </div>

        <p className="footer-text">
          This is a computer-generated result. No signature is required.
        </p>

      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="info-box">
      <p className="info-label">{label}</p>
      <p className="info-value">{value}</p>
    </div>
  );
}

function Row({ subject, marks, percent, grade }) {
  return (
    <tr>
      <td>{subject}</td>
      <td>{marks}</td>
      <td>50</td>
      <td>{percent}</td>
      <td><span className="grade-badge">{grade}</span></td>
    </tr>
  );
}

function Summary({ title, value }) {
  return (
    <div className="summary-card">
      <p className="summary-title">{title}</p>
      <p className="summary-value">{value}</p>
    </div>
  );
}
