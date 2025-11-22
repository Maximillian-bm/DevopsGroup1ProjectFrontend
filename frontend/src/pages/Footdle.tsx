import React, { useEffect, useState } from "react";
import GuessFootballer from "../components/footdle/GuessFootballer";
import "../styles/footdle/FootdlePageStyles.css";
import NavCircles from "../components/NavCircles";
import PageTitle from "../components/PageTitle";
import apiService from "../api/api";

const Footdle: React.FC = () => {
  const [timeUntilReset, setTimeUntilReset] = useState<string>("");

  useEffect(() => {
    let intervalId: number | undefined;

    const fetchResetTime = async () => {
      try {
        const resetInfo = await apiService.getFootdleResetTime();

        const updateCountdown = () => {
          const now = Date.now();
          const resetTime = new Date(resetInfo.nextResetTime).getTime();
          const diff = resetTime - now;

          if (diff <= 0) {
            setTimeUntilReset("Resetting...");
            setTimeout(() => window.location.reload(), 1000);
            return;
          }

          const hours = Math.floor(diff / (1000 * 60 * 60));
          const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((diff % (1000 * 60)) / 1000);

          setTimeUntilReset(`${hours}h ${minutes}m ${seconds}s`);
        };

        updateCountdown();
        intervalId = window.setInterval(updateCountdown, 1000);
      } catch (err) {
        console.error("Failed to fetch reset time:", err);
      }
    };

    fetchResetTime();

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="footdle-page">
      <PageTitle text="Footdle" />
      <div className="footdle-top">
        <NavCircles />
      </div>

      {timeUntilReset && (
        <div className="reset-timer reset-timer--page">
          <span className="reset-timer__badge">Daily lineup</span>
          <div className="reset-timer__content">
            <span className="reset-timer__label">Next player in</span>
            <span className="reset-timer__time">{timeUntilReset}</span>
          </div>
        </div>
      )}

      <div className="footdle-body">
        <GuessFootballer />
      </div>
    </div>
  );
};

export default Footdle;
