import React, { useState, useEffect, useRef } from "react";
import predefinedReplies from "../data/predefinedReplies.json";
import ThumbsFeedback from "../components/ThumbsFeedback";
import StarRating from "../components/StarRating";
import FeedbackModal from "../components/FeedbackModal";
import "../styles/Chat.css";

const initialPredefinedQueries = [
  "Hello",
  "My order has not arrived yet.",
  "How can I reset my password?",
  "I am unable to log in to my account."
];

function Chat() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("currentConversation");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");
  const [showThumbsFor, setShowThumbsFor] = useState(null);
  const [ratings, setRatings] = useState(() => {
    const saved = localStorage.getItem("currentRatings");
    return saved ? JSON.parse(saved) : {};
  });
  const [showStarRatingFor, setShowStarRatingFor] = useState(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackModalMessageId, setFeedbackModalMessageId] = useState(null);
  const [subjectiveFeedback, setSubjectiveFeedback] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("currentConversation", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("currentRatings", JSON.stringify(ratings));
  }, [ratings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now() + "-user",
      sender: "user",
      text: input.trim(),
      timestamp: new Date().toISOString()
    };

    const replyText =
      predefinedReplies[input.trim()] || "Sorry, Did not understand your query!";

    const aiMessage = {
      id: Date.now() + "-ai",
      sender: "ai",
      text: replyText,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMessage, aiMessage]);
    setInput("");
    setShowThumbsFor(aiMessage.id);
    setShowStarRatingFor(null);
    setShowFeedbackModal(false);
    setFeedbackModalMessageId(null);
    setSubjectiveFeedback("");
    inputRef.current?.focus();
  };

  const handleThumbClick = (messageId, thumb) => {
    setRatings((prev) => {
      const newRatings = { ...prev, [messageId]: { ...prev[messageId], thumb } };
      return newRatings;
    });
    if (thumb === "up") {
      setShowStarRatingFor(messageId);
      setShowFeedbackModal(false);
    } else {
      setShowStarRatingFor(null);
      setFeedbackModalMessageId(messageId);
      setShowFeedbackModal(true);
    }
  };

  const handleStarChange = (messageId, stars) => {
    setRatings((prev) => {
      const newRatings = { ...prev, [messageId]: { ...prev[messageId], stars } };
      return newRatings;
    });
  };

  const handleFeedbackSubmit = (messageId, feedbackText) => {
    setRatings((prev) => {
      const newRatings = { ...prev, [messageId]: { ...prev[messageId], feedback: feedbackText } };
      return newRatings;
    });
    setShowFeedbackModal(false);
    setFeedbackModalMessageId(null);
  };

  const handleSaveConversation = () => {
    if (messages.length === 0) return;
    const conversation = {
      id: Date.now(),
      messages,
      ratings,
      subjectiveFeedback,
      savedAt: new Date().toISOString()
    };
    const savedConversations = JSON.parse(localStorage.getItem("pastConversations") || "[]");
    savedConversations.push(conversation);
    localStorage.setItem("pastConversations", JSON.stringify(savedConversations));
    alert("Conversation saved!");
  };

  const handleNewQuery = () => {
    setMessages([]);
    setRatings({});
    setSubjectiveFeedback("");
    setShowThumbsFor(null);
    setShowStarRatingFor(null);
    setShowFeedbackModal(false);
    setFeedbackModalMessageId(null);
    setInput("");
    localStorage.removeItem("currentConversation");
    localStorage.removeItem("currentRatings");
    inputRef.current?.focus();
  };

  const renderThumbs = (message) => {
    if (message.sender !== "ai") return null;
    return (
      <ThumbsFeedback
        messageId={message.id}
        currentRating={ratings[message.id]?.thumb}
        onThumbClick={handleThumbClick}
      />
    );
  };

  const renderStarRating = (message) => {
    if (showStarRatingFor !== message.id) return null;
    return (
      <div className="star-rating-container" aria-label="Rate this response">
        <span>Rate this response:</span>
        <StarRating
          rating={ratings[message.id]?.stars || 0}
          onChange={(stars) => handleStarChange(message.id, stars)}
        />
      </div>
    );
  };

  const renderFeedbackModal = () => {
    if (!showFeedbackModal || !feedbackModalMessageId) return null;
    return (
      <FeedbackModal
        onClose={() => setShowFeedbackModal(false)}
        onSubmit={(text) => handleFeedbackSubmit(feedbackModalMessageId, text)}
      />
    );
  };

  return (
    <div className="chat-container" role="main">
      <div className="predefined-queries" aria-label="Predefined queries">
        {initialPredefinedQueries.map((q) => (
          <button
            key={q}
            className="predefined-query-btn"
            onClick={() => {
              setInput(q);
              inputRef.current?.focus();
            }}
            aria-label={`Predefined query: ${q}`}
          >
            <strong>{q}</strong>
            <br />
            <small>Get immediate AI generated response</small>
          </button>
        ))}
      </div>

      <div className="messages" aria-live="polite" aria-relevant="additions">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.sender === "user" ? "user" : "ai"}`}
            onMouseEnter={() => msg.sender === "ai" && setShowThumbsFor(msg.id)}
            onMouseLeave={() => setShowThumbsFor(null)}
            tabIndex={0}
            aria-label={`${msg.sender === "user" ? "You" : "Customer Support AI"} said: ${msg.text}`}
          >
            <div className="message-header">
              <strong>{msg.sender === "user" ? "You" : "Customer Support AI"}</strong>
              <time dateTime={msg.timestamp}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </time>
            </div>
            <p>{msg.text}</p>
            {showThumbsFor === msg.id && renderThumbs(msg)}
            {renderStarRating(msg)}
          </div>
        ))}
      </div>

      <form className="chat-input-form" onSubmit={handleSubmit} aria-label="Ask your query">
        <input
          type="text"
          placeholder="Please tell me about your query!"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-required="true"
          ref={inputRef}
          aria-label="Query input"
        />
        <button type="submit" aria-label="Ask button">Ask</button>
        <button
          type="button"
          onClick={handleSaveConversation}
          aria-label="Save conversation"
          disabled={messages.length === 0}
        >
          Save
        </button>
      </form>

      {renderFeedbackModal()}

      {messages.length > 0 && (
        <div className="subjective-feedback-container" aria-label="Subjective feedback">
          <label htmlFor="subjective-feedback">Additional feedback (optional):</label>
          <textarea
            id="subjective-feedback"
            value={subjectiveFeedback}
            onChange={(e) => setSubjectiveFeedback(e.target.value)}
            placeholder="Your feedback here..."
            rows={3}
          />
        </div>
      )}

      <button className="new-query-btn" onClick={handleNewQuery} aria-label="New Query?">
        New Query?
      </button>
    </div>
  );
}

export default Chat;
