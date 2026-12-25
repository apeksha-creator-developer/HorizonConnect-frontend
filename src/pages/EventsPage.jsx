// src/pages/EventsPage.jsx
import React, { useState, useMemo } from "react";

import EventCard from "./EventCard";
import PosterModal from "./PosterModal";
import RegisterForm from "./RegisterForm";

import "../styles/EventsPage.css";


/**
 * EventsPage (page-level)
 * - Imports CSS from ../styles/EventsPage.css (see below)
 * - Imports components from ./EventCard, ./PosterModal, ./RegisterForm
 *
 * Dummy static data included per requirements.
 */

const DUMMY_EVENTS = [
  {
    id: "e1",
    title: "Campus Rock Night",
    description: "An evening of live bands and original music.",
    date: "2026-02-14",
    time: "18:30",
    venue: "Main Auditorium",
    category: "Music",
    clubName: "Harmony Club",
    posterUrl: "https://picsum.photos/id/1011/1200/800",
    registeredCount: 124,
    contactDetails: [
      { name: "Rohit", phone: "+91-9876543210" },
      { name: "Meera", phone: "+91-9123456780" }
    ],
    prize: "Best Band ₹10,000"
  },
  {
    id: "e2",
    title: "Hackathon 24H",
    description: "Build solutions in 24 hours. Teams of up to 4.",
    date: "2026-03-05",
    time: "09:00",
    venue: "Innovation Lab",
    category: "Technical",
    clubName: "TechSoc",
    posterUrl: "",
    registeredCount: 78,
    contactDetails: [{ name: "Arjun", phone: "+91-9988776655" }],
    prize: "Top Prize ₹50,000"
  },
  {
    id: "e3",
    title: "Cultural Fiesta",
    description: "Dance, drama and cultural performances by clubs.",
    date: "2026-04-10",
    time: "17:00",
    venue: "Open Grounds",
    category: "Cultural",
    clubName: "Cultura",
    posterUrl: null,
    registeredCount: 210,
    contactDetails: [{ name: "Priya", phone: "+91-9001122334" }]
  },
  {
    id: "e4",
    title: "Inter-College Quiz",
    description: "Test your general knowledge and win trophies.",
    date: "2026-02-28",
    time: "14:00",
    venue: "Lecture Hall 3",
    category: "Competition",
    clubName: "Quiz Club",
    posterUrl: "https://picsum.photos/id/1025/1200/800",
    registeredCount: 56,
    contactDetails: [{ name: "Sahil", phone: "+91-9988001122" }]
  }
];

const CATEGORIES = ["All", "Music", "Technical", "Cultural", "Competition"];

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [posterToShow, setPosterToShow] = useState(null); // { url, title, placeholderColor }
  const [registerEvent, setRegisterEvent] = useState(null); // event object

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DUMMY_EVENTS.filter((ev) => {
      const matchesCategory = category === "All" || ev.category === category;
      const matchesSearch = !q || ev.title.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [search, category]);

  return (
    <div className="events-container">
      <div className="events-page">

       <h1 
  className="page-title">Campus Events</h1>

       <div className="controls">
        <input
          className="search-input"
          placeholder="Search events by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="category-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`cat-btn ${cat === category ? "active" : ""}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="events-grid">
        {filteredEvents.map((ev) => (
          <EventCard
            key={ev.id}
            event={ev}
            onPosterClick={(poster) => setPosterToShow(poster)}
            onRegisterClick={() => setRegisterEvent(ev)}
          />
        ))}

        {filteredEvents.length === 0 && (
          <div className="no-results">No events match your search.</div>
        )}
      </div>

      {posterToShow && (
        <PosterModal poster={posterToShow} onClose={() => setPosterToShow(null)} />
      )}

      {registerEvent && (
        <RegisterForm event={registerEvent} onClose={() => setRegisterEvent(null)} />
      )}
    </div>
    </div>
  );
}