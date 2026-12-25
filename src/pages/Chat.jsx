// src/pages/Chat.jsx
import React, { useEffect, useRef, useState } from "react";
import {
  Menu,
  Search,
  ArrowLeft,
  Video,
  Phone,
  MoreVertical,
  Smile,
  Paperclip,
  Image,
  Mic,
  Send,
} from "lucide-react";
import "../styles/Chat.css";

const groups = [
  { name: "CSE IPL Squad", members: 11, icon: "🏏" },
  { name: "Not Busy", members: 8, icon: "😎" },
  { name: "STEM Group", members: 15, icon: "🔬" },
];

const students = [
  "APEKSHA B",
  "A DHEERAJ",
  "AMBIKA S",
  "AKSHATA Y",
  "A N VENILLA",
  "ADI REDDY NAVEEN",
  "ANKHITHA M",
  "ANKITA DEY",
  "AKSHAYA G N",
  "ARUNKUMAR ACHOLLI",
  "ANAND NAGAPPA SIDDANNAVAR",
];

function initials(name) {
  return name
    .split(" ")
    .map((n) => (n ? n[0] : ""))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function avatarColor(index) {
  const colors = [
    "var(--a)",
    "var(--b)",
    "var(--c)",
    "var(--d)",
    "var(--e)",
    "var(--f)",
    "var(--g)",
  ];
  return colors[index % colors.length];
}

export default function Chat() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [conversations, setConversations] = useState({});
  const [groupConversations, setGroupConversations] = useState({});
  const [messageText, setMessageText] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [conversations, groupConversations, selectedStudent, selectedGroup]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = () => {
    if (!messageText.trim()) return;
    const now = new Date();
    const newMsg = {
      id: Date.now(),
      text: messageText,
      time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      sent: true,
      read: false,
      sender: "You",
    };

    if (selectedGroup) {
      setGroupConversations((prev) => ({
        ...prev,
        [selectedGroup]: [...(prev[selectedGroup] || []), newMsg],
      }));
    } else if (selectedStudent) {
      setConversations((prev) => ({
        ...prev,
        [selectedStudent]: [...(prev[selectedStudent] || []), newMsg],
      }));
    }

    setMessageText("");
    setTimeout(simulateReply, 1100);
  };

  const simulateReply = () => {
    const replies = [
      "Okay!",
      "I'll check and reply.",
      "Nice 👍",
      "Thanks for letting me know.",
      "On it.",
      "Sounds good!",
    ];
    const reply = {
      id: Date.now() + 1,
      text: replies[Math.floor(Math.random() * replies.length)],
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sent: false,
      read: true,
      sender: null,
    };

    if (selectedGroup) {
      setGroupConversations((prev) => ({
        ...prev,
        [selectedGroup]: [...(prev[selectedGroup] || []), reply],
      }));
    } else if (selectedStudent) {
      setConversations((prev) => ({
        ...prev,
        [selectedStudent]: [...(prev[selectedStudent] || []), reply],
      }));
    }
  };

  const filteredStudents = students.filter((s) =>
    s.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentMessages = selectedGroup
    ? groupConversations[selectedGroup] || []
    : selectedStudent
    ? conversations[selectedStudent] || []
    : [];

  return (
    <div className="chat-container">
      {/* ---------- SIDEBAR ---------- */}
      <aside className="chat-sidebar">
        <div className="sidebar-top">
          <button className="icon-btn" onClick={() => {}}>
            <Menu size={20} />
          </button>
          <h2 className="brand">ChatBox</h2>
          <button
            className="icon-btn"
            onClick={() => setShowSearch((s) => !s)}
            title="Search"
          >
            <Search size={18} />
          </button>
        </div>

        {showSearch && (
          <div className="sidebar-search">
            <input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}

        <div className="sidebar-section">
          <h4>GROUPS</h4>
          {groups.map((g, i) => (
            <div
              key={g.name}
              className={`list-item ${selectedGroup === g.name ? "active" : ""}`}
              onClick={() => {
                setSelectedGroup(g.name);
                setSelectedStudent(null);
              }}
            >
              <div className="list-avatar group-avatar">{g.icon}</div>
              <div className="list-meta">
                <div className="list-title">{g.name}</div>
                <div className="list-sub">Tap to start chatting</div>
              </div>
            </div>
          ))}
        </div>

        <div className="sidebar-section">
          <h4>CONTACTS</h4>
          {filteredStudents.map((s, i) => (
            <div
              key={s}
              className={`list-item ${selectedStudent === s ? "active" : ""}`}
              onClick={() => {
                setSelectedStudent(s);
                setSelectedGroup(null);
              }}
            >
              <div
                className="list-avatar"
                style={{ background: avatarColor(i) }}
                aria-hidden
              >
                {initials(s)}
                <span className="online-dot" />
              </div>
              <div className="list-meta">
                <div className="list-title">{s}</div>
                <div className="list-sub">Tap to start chatting</div>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* ---------- MAIN ---------- */}
      <main className="chat-main">
        {/* header */}
        <header className="chat-header">
          {!selectedStudent && !selectedGroup ? (
            <div className="header-empty">
              <div className="header-left">
                <span className="header-title">Select a conversation</span>
              </div>
            </div>
          ) : (
            <div className="header-row">
              <div className="header-left">
                <button
                  className="small-btn"
                  onClick={() => {
                    setSelectedStudent(null);
                    setSelectedGroup(null);
                  }}
                >
                  <ArrowLeft size={18} />
                </button>

                <div className="header-profile">
                  <div
                    className="header-avatar"
                    style={{
                      background: selectedStudent
                        ? "linear-gradient(120deg,#ff9a9e,#fecfef)"
                        : "linear-gradient(120deg,#a18cd1,#fbc2eb)",
                    }}
                  >
                    {selectedGroup ? "G" : initials(selectedStudent || "G")}
                  </div>
                  <div className="header-meta">
                    <div className="header-name">
                      {selectedGroup || selectedStudent}
                    </div>
                    <div className="header-status">Online</div>
                  </div>
                </div>
              </div>

              <div className="header-actions">
                <button className="icon-btn" title="Video call">
                  <Video size={18} />
                </button>
                <button className="icon-btn" title="Voice call">
                  <Phone size={18} />
                </button>
                <button className="icon-btn" title="More">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>
          )}
        </header>

        {/* messages area */}
        <section className="chat-body">
          {(!selectedStudent && !selectedGroup) || currentMessages.length === 0 ? (
            <div className="empty-center">
              <div
                className="big-avatar"
                style={{
                  background: selectedGroup
                    ? "linear-gradient(120deg,#f6d365,#fda085)"
                    : "linear-gradient(120deg,#b2fefa,#0ed2f7)",
                }}
              >
                {selectedGroup ? "G" : selectedStudent ? initials(selectedStudent) : "CB"}
              </div>
              <p className="empty-sub">Start your conversation with</p>
              <h3 className="empty-name">{selectedGroup || selectedStudent || "ChatBox"}</h3>
            </div>
          ) : (
            <div className="messages-list">
              {currentMessages.map((m) => (
                <div
                  key={m.id}
                  className={`message ${m.sent ? "outgoing" : "incoming"}`}
                >
                  <div className="msg-bubble">
                    <div className="msg-text">{m.text}</div>
                    <div className="msg-time">{m.time}</div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </section>

        {/* input area */}
        <footer className="chat-input">
          <div className="input-left">
            <button className="icon-btn soft">
              <Smile size={18} />
            </button>
            <button className="icon-btn soft">
              <Paperclip size={18} />
            </button>
            <button className="icon-btn soft">
              <Image size={18} />
            </button>
          </div>

          <input
            className="message-input"
            placeholder="Type a message..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />

          <div className="input-right">
            {messageText.trim() ? (
              <button className="send-btn" onClick={sendMessage}>
                <Send size={18} />
              </button>
            ) : (
              <button className="icon-btn soft" onClick={() => {}}>
                <Mic size={18} />
              </button>
            )}
          </div>
        </footer>
      </main>
    </div>
  );
}
