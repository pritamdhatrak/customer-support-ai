import React, { useState } from "react";
import "../styles/FeedbackModal.css";

function FeedbackModal({ onClose, onSubmit }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(text);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content">
        <header>
          <h3 id="modal-title">Provide Additional Feedback</h3>
          <button aria-label="Close feedback modal" onClick={onClose} className="close-btn">
            ×
          </button>
        </header>
        <form onSubmit={handleSubmit}>
          <textarea
            aria-label="Additional feedback"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={5}
            placeholder="Enter your feedback here..."
            required
          />
          <button type="submit" aria-label="Submit feedback">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default FeedbackModal;
