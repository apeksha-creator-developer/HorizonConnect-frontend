// src/pages/RegisterForm.jsx
import React, { useState, useEffect } from "react";
import "../styles/RegisterForm.css";

/**
 * RegisterForm component (page-level file used as reusable component)
 * - Imports its CSS from ../styles/RegisterForm.css
 *
 * Props:
 * - event: event object
 * - onClose: function()
 *
 * Shows event details, enquiries and registration form.
 */

export default function RegisterForm({ event, onClose }) {
  const [form, setForm] = useState({
    fullName: "",
    year: "",
    section: "",
    branch: "",
    rollNumber: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone) {
      alert("Please fill in Full Name, Email and Phone Number.");
      return;
    }
    console.log("Registration submitted for event:", event.id, form);
    alert("Registration submitted. Thank you!");
    onClose();
  }

  return (
    <div className="reg-backdrop" onClick={onClose}>
      <div className="reg-modal" onClick={(e) => e.stopPropagation()}>
        <button className="reg-close" onClick={onClose} aria-label="Close registration">✕</button>

        <div className="reg-header">
          <h2>{event.title}</h2>
          <div className="reg-details">
            <div><strong>Date:</strong> {formatDate(event.date)}</div>
            <div><strong>Time:</strong> {event.time}</div>
            <div><strong>Venue:</strong> {event.venue}</div>
          </div>
        </div>

        <div className="reg-body">
          <div className="enquiries">
            <h4>For Further Enquiries</h4>
            <ul>
              {event.contactDetails.map((c, idx) => (
                <li key={idx}>
                  <strong>{c.name}</strong> — {c.phone}
                </li>
              ))}
            </ul>
          </div>

          <form className="reg-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input name="fullName" value={form.fullName} onChange={handleChange} required />
            </label>

            <label>
              Year
              <select name="year" value={form.year} onChange={handleChange} required>
                <option value="">Select year</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
              </select>
            </label>

            <label>
              Section
              <input name="section" value={form.section} onChange={handleChange} />
            </label>

            <label>
              Branch
              <select name="branch" value={form.branch} onChange={handleChange} required>
                <option value="">Select branch</option>
                <option>Computer Science</option>
                <option>Electronics</option>
                <option>Mechanical</option>
                <option>Civil</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Roll Number
              <input name="rollNumber" value={form.rollNumber} onChange={handleChange} />
            </label>

            <label>
              USN
              <input name="USN" value={form.USN} onChange={handleChange} />
            </label>

            <label>
              Email
              <input name="email" type="email" value={form.email} onChange={handleChange} required />
            </label>

            <label>
              Phone Number
              <input name="phone" value={form.phone} onChange={handleChange} required />
            </label>

            <div className="submit-row">
              <button type="submit" className="submit-btn">Submit Registration</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

/* Helpers */
function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return iso;
  }
}