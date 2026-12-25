// Todo.jsx
// Beginner-friendly, self-contained Tasks (To-Do) UI with basic state logic.
// No auth, no backend, no notifications. Uses plain React useState.
// Includes a simple built-in date picker (Day/Month/Year + quick options).

import React, { useMemo, useState } from "react";
import "../styles/Todo.css";

// -------------------------
// Small helpers
// -------------------------

// Format a Date like: 15 Feb 2026
function formatDateReadable(date) {
  if (!date) return "";
  const day = String(date.getDate()).padStart(2, "0");
  const monthShort = date.toLocaleString("en-GB", { month: "short" }); // Feb
  const year = date.getFullYear();
  return `${day} ${monthShort} ${year}`;
}

// Normalize a Date to midnight for clean comparisons
function startOfDay(d) {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isToday(date) {
  const now = new Date();
  return isSameDay(startOfDay(date), startOfDay(now));
}

function isOverdue(date) {
  const now = startOfDay(new Date());
  const d = startOfDay(date);
  return d < now;
}

function isUpcoming(date) {
  const now = startOfDay(new Date());
  const d = startOfDay(date);
  return d > now;
}

function getPriorityColor(priority) {
  switch (priority) {
    case "Low":
      return "#2BB673"; // Green
    case "Medium":
      return "#F4C542"; // Yellow
    case "High":
      return "#E74C3C"; // Red
    default:
      return "#D0D0D0";
  }
}

// Generate a simple unique id
function genId() {
  return Math.random().toString(36).slice(2, 10);
}

// -------------------------
// Main component
// -------------------------
export default function Todo() {
  // Initial sample tasks (optional, can start empty)
  const [tasks, setTasks] = useState([
    {
      id: genId(),
      title: "Finish lab report",
      description: "Submit to portal",
      dueDate: startOfDay(new Date()), // today
      priority: "High",
      status: "PENDING",
    },
    {
      id: genId(),
      title: "Group project discussion",
      description: "Meet with IoT team",
      dueDate: startOfDay(new Date(Date.now() + 24 * 60 * 60 * 1000)), // tomorrow
      priority: "Medium",
      status: "PENDING",
    },
    {
      id: genId(),
      title: "Update resume",
      description: "",
      dueDate: startOfDay(new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)), // 3 days ago
      priority: "Low",
      status: "PENDING",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);

  // New task form state
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newPriority, setNewPriority] = useState("Medium");
  const [newDueDate, setNewDueDate] = useState(null);
  const [reminderEnabled, setReminderEnabled] = useState(false);

  // Date picker UI state (inside modal)
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [pickerDay, setPickerDay] = useState("");
  const [pickerMonth, setPickerMonth] = useState("");
  const [pickerYear, setPickerYear] = useState("");

  // Derived sections
  const todayTasks = useMemo(
    () =>
      tasks.filter(
        (t) => t.status === "PENDING" && t.dueDate && isToday(t.dueDate)
      ),
    [tasks]
  );

  const upcomingTasks = useMemo(
    () =>
      tasks.filter(
        (t) => t.status === "PENDING" && t.dueDate && isUpcoming(t.dueDate)
      ),
    [tasks]
  );

  const overdueTasks = useMemo(
    () =>
      tasks.filter(
        (t) => t.status === "PENDING" && t.dueDate && isOverdue(t.dueDate)
      ),
    [tasks]
  );

  const completedTasks = useMemo(
    () => tasks.filter((t) => t.status === "COMPLETED"),
    [tasks]
  );

  // Toggle task status
  function toggleStatus(id) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "PENDING" ? "COMPLETED" : "PENDING" }
          : t
      )
    );
  }

  // Open modal & reset form
  function openModal() {
    setShowModal(true);
    setNewTitle("");
    setNewDescription("");
    setNewPriority("Medium");
    setNewDueDate(null);
    setReminderEnabled(false);
    setDatePickerOpen(false);
    setPickerDay("");
    setPickerMonth("");
    setPickerYear("");
  }

  // Create task handler
  function createTask() {
    if (!newTitle.trim()) {
      alert("Task Title is required.");
      return;
    }
    if (!newDueDate) {
      alert("Please select a due date.");
      return;
    }

    const newTask = {
      id: genId(),
      title: newTitle.trim(),
      description: newDescription.trim(),
      dueDate: startOfDay(newDueDate),
      priority: newPriority,
      status: "PENDING",
    };
    setTasks((prev) => [newTask, ...prev]);
    setShowModal(false);
  }

  // Date picker quick options
  function setQuickDate(option) {
    const today = startOfDay(new Date());
    let chosen = new Date(today);

    if (option === "TODAY") {
      chosen = new Date(today);
    } else if (option === "TOMORROW") {
      chosen = new Date(today);
      chosen.setDate(chosen.getDate() + 1);
    } else if (option === "NEXT_WEEK") {
      chosen = new Date(today);
      chosen.setDate(chosen.getDate() + 7);
    }

    setNewDueDate(chosen);
    // also reflect in picker selects
    setPickerDay(String(chosen.getDate()));
    setPickerMonth(String(chosen.getMonth())); // 0-11
    setPickerYear(String(chosen.getFullYear()));
  }

  // Build a Date from picker selects (if all are chosen)
  function syncPickerToDate() {
    if (pickerDay && pickerMonth !== "" && pickerYear) {
      const d = new Date(
        Number(pickerYear),
        Number(pickerMonth),
        Number(pickerDay)
      );
      // Validate month/day (e.g., 31 Feb should fallback)
      if (!isNaN(d.getTime())) {
        setNewDueDate(d);
      }
    }
  }

  // Prepare options for selects
  const days = Array.from({ length: 31 }, (_, i) => String(i + 1));
  const months = [
    { value: "0", label: "Jan" },
    { value: "1", label: "Feb" },
    { value: "2", label: "Mar" },
    { value: "3", label: "Apr" },
    { value: "4", label: "May" },
    { value: "5", label: "Jun" },
    { value: "6", label: "Jul" },
    { value: "7", label: "Aug" },
    { value: "8", label: "Sep" },
    { value: "9", label: "Oct" },
    { value: "10", label: "Nov" },
    { value: "11", label: "Dec" },
  ];
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 7 }, (_, i) => String(currentYear + i)); // next 7 years

  // When picker changes, sync to a Date object
  function handleDayChange(val) {
    setPickerDay(val);
    // defer sync to next tick to ensure all states updated predictably
    setTimeout(syncPickerToDate, 0);
  }
  function handleMonthChange(val) {
    setPickerMonth(val);
    setTimeout(syncPickerToDate, 0);
  }
  function handleYearChange(val) {
    setPickerYear(val);
    setTimeout(syncPickerToDate, 0);
  }

  // -------------------------
  // Task card component
  // -------------------------
  function TaskCard({ task }) {
    const color = getPriorityColor(task.priority);
    return (
      <div className="task-card" style={{ borderLeftColor: color }}>
        <div className="task-card-top-row">
          <input
            type="checkbox"
            checked={task.status === "COMPLETED"}
            onChange={() => toggleStatus(task.id)}
            aria-label="Mark task complete"
          />
          <div className="task-card-texts">
            <div className="task-card-title">{task.title}</div>
            {task.description ? (
              <div className="task-card-desc">{task.description}</div>
            ) : null}
          </div>
          <span className={`priority-badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
        </div>
        <div className="task-card-bottom-row">
          <span className="due-label">Due:</span>
          <span className="due-date">{formatDateReadable(task.dueDate)}</span>
        </div>
      </div>
    );
  }

  // -------------------------
  // Render
  // -------------------------
  return (
    <div className="todo-page">
      <header className="todo-header">
        <h1 className="todo-title">Tasks</h1>
        <p className="todo-subtitle">Plan smart, finish strong</p>
      </header>

      <section className="todo-section">
        <h2 className="todo-section-title">Today</h2>
        {todayTasks.length === 0 ? (
          <div className="empty-text">No tasks for today.</div>
        ) : (
          todayTasks.map((t) => <TaskCard key={t.id} task={t} />)
        )}
      </section>

      <section className="todo-section">
        <h2 className="todo-section-title">Upcoming</h2>
        {upcomingTasks.length === 0 ? (
          <div className="empty-text">No upcoming tasks.</div>
        ) : (
          upcomingTasks.map((t) => <TaskCard key={t.id} task={t} />)
        )}
      </section>

      <section className="todo-section">
        <h2 className="todo-section-title">Overdue</h2>
        {overdueTasks.length === 0 ? (
          <div className="empty-text">No overdue tasks. Nice!</div>
        ) : (
          overdueTasks.map((t) => <TaskCard key={t.id} task={t} />)
        )}
      </section>

      <section className="todo-section">
        <div className="completed-header">
          <h2 className="todo-section-title">Completed</h2>
          <button
            className="view-completed-btn"
            onClick={() => setShowCompleted((s) => !s)}
          >
            {showCompleted ? "Hide Completed" : "View Completed"}
          </button>
        </div>
        {showCompleted && (
          <>
            {completedTasks.length === 0 ? (
              <div className="empty-text">No completed tasks yet.</div>
            ) : (
              completedTasks.map((t) => <TaskCard key={t.id} task={t} />)
            )}
          </>
        )}
      </section>

      {/* Floating Action Button */}
      <button className="fab" onClick={openModal} aria-label="Add new task">
        +
      </button>

      {/* Add New Task Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add New Task</h3>
              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              {/* Task Title */}
              <label className="field-label">Task Title *</label>
              <input
                className="text-input"
                type="text"
                placeholder="e.g., Prepare for IoT quiz"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />

              {/* Description */}
              <label className="field-label">Description (optional)</label>
              <textarea
                className="text-area"
                placeholder="Add details or subtasks..."
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
              />

              {/* Due Date + picker toggle */}
              <label className="field-label">Due Date</label>
              <div className="date-row">
                <input
                  className="text-input"
                  type="text"
                  readOnly
                  placeholder="Select a date"
                  value={newDueDate ? formatDateReadable(newDueDate) : ""}
                  onClick={() => setDatePickerOpen(true)}
                />
                <button
                  className="calendar-btn"
                  onClick={() => setDatePickerOpen(true)}
                  aria-label="Open calendar"
                >
                  📅
                </button>
              </div>

              {/* Full date picker (Day/Month/Year + quick options) */}
              {datePickerOpen && (
                <div className="date-picker">
                  <div className="quick-options">
                    <button
                      className="quick-btn"
                      onClick={() => setQuickDate("TODAY")}
                    >
                      Today
                    </button>
                    <button
                      className="quick-btn"
                      onClick={() => setQuickDate("TOMORROW")}
                    >
                      Tomorrow
                    </button>
                    <button
                      className="quick-btn"
                      onClick={() => setQuickDate("NEXT_WEEK")}
                    >
                      Next Week
                    </button>
                  </div>

                  <div className="picker-row">
                    <div className="picker-col">
                      <span className="picker-label">Day</span>
                      <select
                        className="picker-select"
                        value={pickerDay}
                        onChange={(e) => handleDayChange(e.target.value)}
                      >
                        <option value="">--</option>
                        {days.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="picker-col">
                      <span className="picker-label">Month</span>
                      <select
                        className="picker-select"
                        value={pickerMonth}
                        onChange={(e) => handleMonthChange(e.target.value)}
                      >
                        <option value="">--</option>
                        {months.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="picker-col">
                      <span className="picker-label">Year</span>
                      <select
                        className="picker-select"
                        value={pickerYear}
                        onChange={(e) => handleYearChange(e.target.value)}
                      >
                        <option value="">--</option>
                        {years.map((y) => (
                          <option key={y} value={y}>
                            {y}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="picker-actions">
                    <button
                      className="picker-confirm"
                      onClick={() => setDatePickerOpen(false)}
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}

              {/* Priority segmented buttons */}
              <label className="field-label">Priority</label>
              <div className="segmented">
                {["Low", "Medium", "High"].map((p) => (
                  <button
                    key={p}
                    className={`segment-btn ${p.toLowerCase()} ${
                      newPriority === p ? "active" : ""
                    }`}
                    onClick={() => setNewPriority(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Reminder toggle (UI only, no logic) */}
              <label className="field-label">Reminder</label>
              <div className="toggle-row">
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={reminderEnabled}
                    onChange={(e) => setReminderEnabled(e.target.checked)}
                  />
                  <span className="toggle-slider" />
                </label>
                <span className="toggle-text">
                  {reminderEnabled ? "On" : "Off"}
                </span>
              </div>
            </div>

            <div className="modal-footer">
              <button className="secondary-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="primary-btn" onClick={createTask}>
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}