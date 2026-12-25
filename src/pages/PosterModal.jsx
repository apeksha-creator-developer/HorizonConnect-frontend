// src/pages/PosterModal.jsx
import React, { useEffect } from "react";
import "../styles/PosterModal.css";

/**
 * PosterModal component (page-level file used as reusable component)
 * - Imports its CSS from ../styles/PosterModal.css
 *
 * Props:
 * - poster: { url: string|null, title: string, placeholderColor: string }
 * - onClose: function()
 */

export default function PosterModal({ poster, onClose }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const { url, title, placeholderColor } = poster;

  return (
    <div className="poster-modal-backdrop" onClick={onClose}>
      <div className="poster-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close poster">✕</button>

        <div className="poster-full">
          {url ? (
            <img src={url} alt={title} className="poster-full-img" />
          ) : (
            <div className="poster-full-placeholder" style={{ backgroundColor: placeholderColor }}>
              <div className="poster-full-text">{title}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}