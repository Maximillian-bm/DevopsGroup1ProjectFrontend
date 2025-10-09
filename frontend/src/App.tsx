import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Foodle from "./pages/Foodle";
import Home from "./pages/Home";

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/foodle" element={<Foodle />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
