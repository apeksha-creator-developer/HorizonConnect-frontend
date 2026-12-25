// src/pages/EventCard.jsx
import React from "react";
import "../styles/EventCard.css";

/**
 * EventCard component (page-level file used as reusable component)
 * - Imports its CSS from ../styles/EventCard.css
 *
 * Props:
 * - event: event object
 * - onPosterClick: function({ url, title, placeholderColor })
 * - onRegisterClick: function()
 */

export default function EventCard({ event, onPosterClick, onRegisterClick }) {
  const {
    title,
    description,
    date,
    time,
    venue,
    clubName,
    posterUrl,
    registeredCount,
    prize
  } = event;

  const placeholderColor = stringToColor(clubName || title);

  function handlePosterClick() {
    onPosterClick({
      url: posterUrl || null,
      title,
      placeholderColor
    });
  }

  return (
    <div className="event-card">
      <div
        className="poster-block"
        onClick={handlePosterClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") handlePosterClick();
        }}
      >
        {posterUrl ? (
          <img src={posterUrl} alt={`${title} poster`} className="poster-img" />
        ) : (
          <div
            className="poster-placeholder"
            style={{ backgroundColor: placeholderColor }}
          >
            <div className="placeholder-text">{clubName ? clubName : title}</div>
          </div>
        )}

        <div className="poster-overlay">
          <span className="club-badge">{clubName}</span>
          {prize && <span className="prize-badge">{prize}</span>}
        </div>
      </div>

      <div className="event-body">
        <h3 className="event-title">{title}</h3>
        <p className="event-desc">{description}</p>

        <div className="event-meta">
          <div><strong>Date:</strong> {formatDate(date)}</div>
          <div><strong>Time:</strong> {time}</div>
          <div><strong>Venue:</strong> {venue}</div>
          <div><strong>Registered:</strong> {registeredCount}</div>
        </div>

        <div className="event-actions">
          <button className="register-btn" onClick={onRegisterClick}>
            Register
          </button>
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

function stringToColor(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue} 60% 70%)`;
}