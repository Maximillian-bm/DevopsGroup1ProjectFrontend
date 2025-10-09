import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Foodle from "./pages/Foodle";

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/foodle" element={<Foodle />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
