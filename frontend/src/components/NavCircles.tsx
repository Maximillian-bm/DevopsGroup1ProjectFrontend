import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/NavCircles.css";

const NavCircles: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { label: "Home", route: "/" },
    { label: "Game Hub", route: "/gameHub" },
    { label: "Foodle", route: "/foodle" },
    { label: "Guess the Image", route: "/imgGuess" },
    { label: "Transfer History", route: "/transfer" },
    { label: "Higher or Lower", route: "/higherLower" },
  ];

  return (
    <div className="nav-circles">
      {navItems.map((item) => (
        <Link
          key={item.route}
          to={item.route}
          className={`nav-circle ${
            location.pathname === item.route ? "active" : ""
          }`}
        >
          <span className="nav-circle-label">{item.label}</span>
        </Link>
      ))}
    </div>
  );
};

export default NavCircles;
