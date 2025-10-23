import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import GameHub from "./pages/GameHub";
import Layout from "./layout/Layout";
import Footdle from "./pages/Footdle.tsx";

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path = "/" element = {<Layout />}>
          <Route index element = {<Home />} />
          <Route path = "gamehub" element = {<GameHub />} />
          <Route path = "foodle" element = {<Footdle />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
