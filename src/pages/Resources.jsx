// src/pages/Resources.jsx
import React from "react";
import "../styles/Resources.css";

const resources = [
  {
    title: "Calculus - Differentiation Basics",
    subject: "Mathematics",
    type: "Lecture Notes",
    teacher: "Dr. Sarah Johnson",
    date: "Jan 25",
    size: "2.4 MB",
    isNew: true,
  },
  {
    title: "Quantum Mechanics Introduction",
    subject: "Physics",
    type: "Study Guide",
    teacher: "Prof. Michael Chen",
    date: "Jan 24",
    size: "3.1 MB",
    isNew: true,
  },
  {
    title: "Organic Chemistry Reactions",
    subject: "Chemistry",
    type: "Reference Material",
    teacher: "Dr. Emily Watson",
    date: "Jan 23",
    size: "1.8 MB",
  },
  {
    title: "Cell Biology Practice Problems",
    subject: "Biology",
    type: "Practice Problems",
    teacher: "Dr. James Wilson",
    date: "Jan 22",
    size: "956 KB",
  },
  {
    title: "Data Structures - Trees and Graphs",
    subject: "Computer Science",
    type: "Lecture Notes",
    teacher: "Prof. Alex Kumar",
    date: "Jan 21",
    size: "2.7 MB",
  },
  {
    title: "Linear Algebra Study Guide",
    subject: "Mathematics",
    type: "Study Guide",
    teacher: "Dr. Sarah Johnson",
    date: "Jan 20",
    size: "3.3 MB",
  },
];

export default function Resources() {
  return (
    <div className="resources-root">
      {/* Top header across whole page */}
      <header className="resources-topbar">
        <div className="left-group">
          <button className="menu-btn">☰</button>
          <h1 className="app-title">Resources</h1>
        </div>

        <div className="right-group">
          <div className="search-mini">🔎 Search notes</div>
          <button className="notify-btn">🔔 Notifications</button>
        </div>
      </header>

      {/* Two-column layout: sidebar + content */}
      <div className="resources-layout">
        {/* Sidebar (desktop sticky) */}
        <aside className="resources-sidebar">
          <div className="sidebar-card">
            <input
              className="big-search"
              placeholder="Search notes by title or teacher..."
            />
            <div className="sidebar-filters">
              <label>
                <div className="filter-label">Subject</div>
                <select>
                  <option>All Subjects</option>
                  <option>Mathematics</option>
                  <option>Physics</option>
                  <option>Computer Science</option>
                  <option>Chemistry</option>
                  <option>Biology</option>
                </select>
              </label>

              <label>
                <div className="filter-label">Type</div>
                <select>
                  <option>All Types</option>
                  <option>Lecture Notes</option>
                  <option>Study Guide</option>
                  <option>Practice Problems</option>
                </select>
              </label>

              <label>
                <div className="filter-label">Sort</div>
                <select>
                  <option>Newest</option>
                  <option>Oldest</option>
                  <option>Largest</option>
                  <option>Smallest</option>
                </select>
              </label>
            </div>
          </div>

          <div className="sidebar-card small">
            <h4>Quick subjects</h4>
            <ul className="subject-list">
              <li>Mathematics</li>
              <li>Computer Science</li>
              <li>Physics</li>
              <li>Chemistry</li>
              <li>Biology</li>
            </ul>
          </div>

          <div className="sidebar-card small">
            <h4>Showing</h4>
            <p className="muted">{resources.length} resources</p>
          </div>
        </aside>

        {/* Main content grid */}
        <main className="resources-content">
          <div className="grid">
            {resources.map((r, idx) => (
              <article className="resource-card" key={idx}>
                {r.isNew && <span className="new-badge">NEW</span>}

                <div className="card-top">
                  <div className="file-icon">📄</div>
                  <div className="title-section">
                    <h3 className="resource-title">{r.title}</h3>
                    <div className="resource-subject">{r.subject}</div>
                  </div>
                </div>

                <div className="card-meta">
                  <div className="meta-left">
                    <div className="meta-row">📚 {r.type}</div>
                    <div className="meta-row">👤 {r.teacher}</div>
                  </div>
                  <div className="meta-right">
                    <div className="meta-row">📅 {r.date}</div>
                    <div className="meta-row">{r.size}</div>
                  </div>
                </div>

                <div className="card-actions">
                  <button className="download-btn">⬇ Download</button>
                  <div className="more-actions">⋯</div>
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
