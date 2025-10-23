import React from "react";
import { Link } from "react-router-dom";
import AppTitle from "../components/AppTitle";

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <AppTitle />
      <div className="home-actions">
        <Link to="/gamehub" className="play-btn">
          Play
        </Link>
      </div>
    </div>
  );
};

export default Home;
