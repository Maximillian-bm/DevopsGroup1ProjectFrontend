import React from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import "../styles/GameHub.css";

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <div className="home-page-title">
        <PageTitle text="Football Quiz Games" />
      </div>

      <div className="center-game-cards">
        <Link to="/gameHub" className="game-card game-card--link">
          <span>Play</span>
        </Link>
      </div>
    </div>
  );
};

export default Home;
