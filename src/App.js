import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Chat from "./pages/Chat";
import History from "./pages/History";
import "./styles/App.css";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <Router>
      <div className={darkMode ? "app dark" : "app light"}>
        <header>
          <h1>Customer Support AI</h1>
          <div className="mode-toggle">
            <button
              aria-label="Toggle dark/light mode"
              onClick={() => setDarkMode((prev) => !prev)}
            >
              {darkMode ? "Light" : "Dark"}
            </button>
          </div>
        </header>
        <nav className="side-nav">
          <Link to="/" className="nav-link" aria-label="New Query?">
            New Query?
          </Link>
          <Link to="/history" className="nav-link" aria-label="Past Conversations">
            Past Conversations
          </Link>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Chat />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
