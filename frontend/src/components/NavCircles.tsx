import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/NavCircles.css";

const NavCircles: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { label: "Home", route: "/" },
    { label: "Main Mode", route: "/mainmode" },
    { label: "Game Hub", route: "/gamehub" },
    { label: "Foodle", route: "/foodle" },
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
