import React from "react";
import { Link } from "react-router-dom";
import PageTitle from "../components/PageTitle";

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <PageTitle text="Football Quiz Games" />
      <div className="home-actions">
        <Link to="/gameHub" className="play-btn">
          Play
        </Link>
      </div>
    </div>
  );
};

export default Home;
