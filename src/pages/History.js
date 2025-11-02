import React, { useState, useEffect } from "react";
import "../styles/History.css";

function History() {
  const [conversations, setConversations] = useState([]);
  const [filterRating, setFilterRating] = useState("all");

  useEffect(() => {
    const saved = localStorage.getItem("pastConversations");
    if (saved) {
      setConversations(JSON.parse(saved));
    }
  }, []);

  const filteredConversations = conversations.filter((conv) => {
    if (filterRating === "all") return true;
    return conv.messages.some((msg) => {
      if (msg.sender !== "ai") return false;
      const rating = conv.ratings?.[msg.id];
      return rating?.stars === Number(filterRating);
    });
  });

  return (
    <div className="history-container" role="main">
      <h2>Conversation History</h2>
      <label htmlFor="filter-rating">Filter by rating</label>
      <select
        id="filter-rating"
        value={filterRating}
        onChange={(e) => setFilterRating(e.target.value)}
        aria-label="Filter conversations by rating"
      >
        <option value="all">All Ratings</option>
        <option value="5">5 stars</option>
        <option value="4">4 stars</option>
        <option value="3">3 stars</option>
        <option value="2">2 stars</option>
        <option value="1">1 star</option>
      </select>

      {filteredConversations.length === 0 && (
        <p>No conversations found for the selected filter.</p>
      )}

      <div className="conversations-list">
        {filteredConversations.map((conv) => (
          <div key={conv.id} className="conversation">
            {conv.messages.map((msg) => (
              <div
                key={msg.id}
                className={`message ${msg.sender === "user" ? "user" : "ai"}`}
                aria-label={`${msg.sender === "user" ? "You" : "Customer Support AI"} said: ${msg.text}`}
              >
                <div className="message-header">
                  <strong>{msg.sender === "user" ? "You" : "Customer Support AI"}</strong>
                  <time dateTime={msg.timestamp}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </time>
                </div>
                <p>{msg.text}</p>
                {msg.sender === "ai" && conv.ratings?.[msg.id]?.thumb && (
                  <div className="rating-summary" aria-label="Rating summary">
                    <span>
                      {conv.ratings[msg.id].thumb === "up" ? "Ì±ç" : "Ì±é"}
                    </span>
                    {conv.ratings[msg.id].stars ? (
                      <span aria-label={`Star rating: ${conv.ratings[msg.id].stars} out of 5`}>
                        {"‚≠ê".repeat(conv.ratings[msg.id].stars)}
                        {"‚òÜ".repeat(5 - conv.ratings[msg.id].stars)}
                      </span>
                    ) : null}
                    {conv.ratings[msg.id].feedback && (
                      <p className="additional-feedback">
                        Feedback: {conv.ratings[msg.id].feedback}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
            {conv.subjectiveFeedback && (
              <div className="subjective-feedback">
                <strong>Subjective Feedback:</strong>
                <p>{conv.subjectiveFeedback}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;
