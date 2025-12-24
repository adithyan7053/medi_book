import { useState } from "react";
import { ChatBot } from "./components/ChatBot/ChatBot";
import { HomePage } from "./pages/HomePage";
import "./App.css";

type Page = "home" | "booking";

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const navigateToBooking = () => {
    setCurrentPage("booking");
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setCurrentPage("home");
    window.scrollTo(0, 0);
  };

  return (
    <div className="app">
      {currentPage === "home" && (
        <HomePage onNavigateToBooking={navigateToBooking} />
      )}
      {currentPage === "booking" && (
        <div className="booking-page">
          <button className="back-button" onClick={navigateToHome}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>
          <ChatBot />
        </div>
      )}
    </div>
  );
}

export default App;
