import React, { useState } from "react";
import { addWellnessData } from "../api";

export default function ActionsPanel() {
  const [kudos, setKudos] = useState("");
  const [pulse, setPulse] = useState("");
  const userName = "p";

  const submitKudos = async () => {
    if (!kudos.trim()) return;
    await addWellnessData({ name: userName, stressLevel: 0, mood: "neutral", pulse: null, kudos });
    setKudos("");
    alert("👏 Kudos sent!");
  };

  const submitPulse = async () => {
    if (!pulse.trim()) return;
    await addWellnessData({ name: userName, stressLevel: 0, mood: "neutral", pulse: Number(pulse), kudos: null });
    setPulse("");
    alert("💓 Pulse updated!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Kudos / Update Pulse</h2>

      <div>
        <h3>👏 Send Kudos</h3>
        <input value={kudos} onChange={(e) => setKudos(e.target.value)} placeholder="Enter kudos" />
        <button onClick={submitKudos}>Send</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>💓 Update Pulse</h3>
        <input type="number" value={pulse} onChange={(e) => setPulse(e.target.value)} placeholder="Enter BPM" />
        <button onClick={submitPulse}>Update</button>
      </div>
    </div>
  );
}
