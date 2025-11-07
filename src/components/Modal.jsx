import React from "react";

export default function Modal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        padding: "20px",
        background: "white",
        borderTop: "1px solid #ccc",
        zIndex: 1000,
      }}
    >
      <button onClick={onClose}>Close</button>
      <h3>Modal Content</h3>
      <p>This is a bottom modal.</p>
    </div>
  );
}
