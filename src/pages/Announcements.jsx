import React, { useEffect, useState } from "react";
import "../styles/Announcements.css";

const Announcements = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const today = new Date();
    setCurrentDate(
      today.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  const announcements = [
    {
      id: 1,
      category: "urgent",
      featured: true,
      title: "Mid-Semester Examination Schedule Released",
      desc:
        "Mid-sem exam timetable is released. Check your student portal. Exams start from Feb 15, 2026.",
      date: "Jan 27, 2026",
      time: "10:00 AM",
    },
    {
      id: 2,
      category: "scholarship",
      title: "Merit Scholarship Applications Open",
      desc:
        "Students with GPA above 8.5 can apply for Merit Scholarship. Last date Feb 10, 2026.",
      date: "Jan 26, 2026",
      time: "2:30 PM",
    },
    {
      id: 3,
      category: "academic",
      title: "Assignment Deadline Extended",
      desc:
        "DBMS assignment deadline extended to Feb 3rd due to portal issues.",
      date: "Jan 25, 2026",
      time: "11:00 AM",
    },
    {
      id: 4,
      category: "administrative",
      title: "Fee Payment Deadline Approaching",
      desc:
        "Semester fee must be paid before Jan 31, 2026 to avoid late fine.",
      date: "Jan 23, 2026",
      time: "3:45 PM",
    },
  ];

  return (
    <div className="ann-container">
      <header className="ann-header">
        <h1>Campus Updates</h1>
        <p>Latest announcements and notices</p>
        <div className="ann-date">{currentDate}</div>
      </header>

      <div className="ann-filters">
        {["all", "scholarship", "academic", "administrative", "urgent"].map(
          (cat) => (
            <button
              key={cat}
              className={activeCategory === cat ? "active" : ""}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          )
        )}
      </div>

      <div className="ann-grid">
        {announcements
          .filter(
            (a) => activeCategory === "all" || a.category === activeCategory
          )
          .map((item) => (
            <div
              key={item.id}
              className={`ann-card ${item.featured ? "featured" : ""}`}
            >
              {item.featured && <span className="featured-badge">Featured</span>}

              <div className="ann-top">
                <span className={`badge ${item.category}`}>
                  {item.category}
                </span>
                <div className="time">
                  <strong>{item.date}</strong>
                  <span>{item.time}</span>
                </div>
              </div>

              <h2>{item.title}</h2>
              <p>{item.desc}</p>

              <a href="#" className="read-more">
                Read more →
              </a>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Announcements;
