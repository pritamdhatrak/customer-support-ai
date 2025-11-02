import React from "react";
import "../styles/ThumbsFeedback.css";

function ThumbsFeedback({ messageId, currentRating, onThumbClick }) {
  return (
    <div className="thumbs-feedback" aria-label="Thumbs up or down feedback">
      <button
        className={`thumb-btn up ${currentRating === "up" ? "selected" : ""}`}
        aria-pressed={currentRating === "up"}
        aria-label="Thumbs up"
        onClick={() => onThumbClick(messageId, "up")}
      >
        Ì±ç
      </button>
      <button
        className={`thumb-btn down ${currentRating === "down" ? "selected" : ""}`}
        aria-pressed={currentRating === "down"}
        aria-label="Thumbs down"
        onClick={() => onThumbClick(messageId, "down")}
      >
        Ì±é
      </button>
    </div>
  );
}

export default ThumbsFeedback;
