import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AtmosHome from "./components/AtmosHome";
import WellnessForm from "./components/WellnessForm";
import Dashboard from "./components/Dashboard";
import ActionsPanel from "./components/ActionsPanel";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<AtmosHome />} />

        {/* Wellness Form */}
        <Route path="/wellness" element={<WellnessForm />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Actions Panel */}
        <Route path="/actions" element={<ActionsPanel />} />

      </Routes>
    </Router>
  );
}
