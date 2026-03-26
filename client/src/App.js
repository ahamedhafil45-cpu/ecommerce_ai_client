import React, { useState } from "react";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

export default function App() {
  const [page, setPage] = useState("landing");
  const [transitioning, setTransitioning] = useState(false);
  const [direction, setDirection] = useState("forward");

  const navigate = (to, dir = "forward") => {
    setDirection(dir);
    setTransitioning(true);
    setTimeout(() => {
      setPage(to);
      setTransitioning(false);
    }, 420);
  };

  const pageClass = `page-wrapper ${transitioning ? `exit-${direction}` : "enter"}`;

  return (
    <div className="app-root">
      <div className={pageClass}>
        {page === "landing" && <LandingPage navigate={navigate} />}
        {page === "login" && <LoginPage navigate={navigate} />}
        {page === "signup" && <SignupPage navigate={navigate} />}
      </div>
    </div>
  );
}
