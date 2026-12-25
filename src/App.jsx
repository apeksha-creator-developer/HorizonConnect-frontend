import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Attendance from "./pages/Attendance";
import ToDo from "./pages/ToDo"
import EventsPage from "./pages/EventsPage";
import Timetable from "./pages/Timetable";
import Results from"./pages/Results";
import Chat from"./pages/Chat";
import Resources from"./pages/Resources";
import Announcements from "./pages/Announcements";
import Settings from "./pages/Settings";

function App() {
  return (
    <Routes>
      {/* Login Page */}
      <Route path="/" element={<Login />} />

      {/* Home Dashboard Page */}
      <Route path="/home" element={<Home />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/todo" element={<ToDo />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/timetable" element={<Timetable />} />
      <Route path="/results" element={<Results />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}


export default App;

