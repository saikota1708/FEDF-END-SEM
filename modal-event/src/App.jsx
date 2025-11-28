import React, { useState } from "react";

function EventModal({ event, closeModal }) {
  return (
    <div style={styles.modalBackground}>
      <div style={styles.modalBox}>
        <h2>{event.title}</h2>
        <p>{event.description}</p>
        <button style={styles.closeBtn} onClick={closeModal}>
          Close
        </button>
      </div>
    </div>
  );
}

export default function EventPortal() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const event = {
    title: "Tech Fest 2025",
    description: "Annual technology festival with coding competition.",
  };

  const openModal = () => {
    setSelectedEvent(event);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.contentWrapper}>
        <h1>Upcoming Events</h1>

        <div style={styles.card}>
          <h3>{event.title}</h3>
          <button style={styles.viewBtn} onClick={openModal}>
            View Details
          </button>
        </div>

        {isModalOpen && (
          <EventModal event={selectedEvent} closeModal={closeModal} />
        )}
      </div>
    </div>
  );
}

const styles = {
  pageContainer: {
    minHeight: "100vh",
    width: "100vw",              // full screen width
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4f46e5, #0ea5e9)", // full-screen bg
    overflow: "hidden",
  },
  contentWrapper: {
    textAlign: "center",
    color: "#ffffff",
  },
  modalBackground: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(15, 23, 42, 0.8)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#facc15",
    padding: "25px",
    borderRadius: "12px",
    width: "320px",
    textAlign: "center",
    color: "#1e293b",
  },
  card: {
    padding: "20px",
    border: "2px solid #38bdf8",
    width: "260px",
    borderRadius: "10px",
    margin: "20px auto 0",
    backgroundColor: "#020617",
  },
  viewBtn: {
    marginTop: "10px",
    padding: "8px 15px",
    backgroundColor: "#38bdf8",
    color: "#0f172a",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
  closeBtn: {
    marginTop: "15px",
    padding: "8px 15px",
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
  },
};
