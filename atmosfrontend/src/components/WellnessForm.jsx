import React, { useState } from "react";
import { addWellnessData } from "../api";
import socket from "../socket";
import { useNavigate } from "react-router-dom";

export default function WellnessForm() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [stressLevel, setStressLevel] = useState("");
  const [mood, setMood] = useState("");
  const [pulse, setPulse] = useState("");
  const [kudos, setKudos] = useState("");

  async function handleSave() {
    const payload = {
      name,
      stressLevel: Number(stressLevel) || 0,
      mood,
      pulses: pulse ? [{ value: Number(pulse) }] : [],
      kudos: kudos ? [{ message: kudos }] : [],
    };

    const res = await addWellnessData(payload);
    if (res) {
      if (pulse) socket.emit("pulseUpdate", Number(pulse));
      if (kudos) socket.emit("kudos", kudos);
      alert("✅ All data saved!");
      navigate("/dashboard");
    } else {
      alert("❌ Error while saving data");
    }
  }

  return (
    <div className="form-container">
      

      <div className="form-card">
        <h2 className="form-title">Add Wellness Data</h2>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
          />
        </div>

        <div className="form-group">
          <label>Stress Level (1–10)</label>
          <input
            type="number"
            min="1"
            max="10"
            value={stressLevel}
            onChange={(e) => setStressLevel(e.target.value)}
            placeholder="Enter stress level"
          />
        </div>

        <div className="form-group">
          <label>Mood</label>
          <input
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="Enter mood"
          />
        </div>

        <div className="form-group">
          <label>Pulse (BPM)</label>
          <input
            type="number"
            value={pulse}
            onChange={(e) => setPulse(e.target.value)}
            placeholder="Enter pulse"
          />
        </div>

        <div className="form-group">
          <label>Kudos</label>
          <textarea
            value={kudos}
            onChange={(e) => setKudos(e.target.value)}
            placeholder="Write a kudos message"
          />
        </div>

        <button className="save-btn" onClick={handleSave}>
          Save All Data
        </button>
      </div>
    </div>
  );
}
