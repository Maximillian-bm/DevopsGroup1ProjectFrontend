import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Foodle from "./pages/Foodle";
import Home from "./pages/Home";
import GameHub from "./pages/GameHub";
import Layout from "./layout/Layout";
import MainMode from "./pages/MainMode";
const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path = "/" element = {<Layout />}>
          <Route index element = {<Home />} />
          <Route path = "foodle" element = {<Foodle />} />
          <Route path = "gamehub" element = {<GameHub />} />
          <Route path = "mainmode" element = {<MainMode />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
