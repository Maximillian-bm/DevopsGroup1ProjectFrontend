import React, { useState, useEffect } from "react";
import GuessFootballer from "../components/footdle/GuessFootballer";
import "../styles/footdle/FootdlePageStyles.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle";
import apiService from "../api/api";

const Footdle: React.FC = () => {
  const [timeUntilReset, setTimeUntilReset] = useState<string>("");

  useEffect(() => {
    const fetchResetTime = async () => {
      try {
        const resetInfo = await apiService.getFootdleResetTime();

        const updateCountdown = () => {
          const now = Date.now();
          const resetTime = new Date(resetInfo.nextResetTime).getTime();
          const diff = resetTime - now;

          if (diff <= 0) {
            setTimeUntilReset("Resetting...");
            // Refresh the page when reset happens
            setTimeout(() => window.location.reload(), 1000);
            return;
          }

          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);

          setTimeUntilReset(`${hours}h ${minutes}m ${seconds}s`);
        };

        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);

        return () => clearInterval(interval);
      } catch (error) {
        console.error("Failed to fetch reset time:", error);
      }
    };

    fetchResetTime();
  }, []);

  return (
    <div className="footdle-page">
      <PageTitle text="Footdle" />
      <NavCircles />

      {timeUntilReset && (
        <div className="reset-timer">
          Next player in: {timeUntilReset}
        </div>
      )}

      <div className="footdle-body">
        <GuessFootballer />
      </div>
    </div>
  )
}

export default Footdle;
