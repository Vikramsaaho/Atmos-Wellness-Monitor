import React, { useEffect, useState } from "react";
import { fetchWellnessData } from "../api";
import socket from "../socket";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [teamData, setTeamData] = useState([]);

  // Load Initial Data
  useEffect(() => {
    const loadData = async () => {
      const data = await fetchWellnessData();
      if (!data) return;

      const sortedData = data.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
      setTeamData(sortedData);
    };

    loadData();
  }, []);

  // Real-time Data Listener
  useEffect(() => {
    const handleNewData = (data) => {
      setTeamData((prev) => [...prev, data]);
    };

    socket.on("newWellnessData", handleNewData);
    return () => socket.off("newWellnessData", handleNewData);
  }, []);

  return (
    <div className="dashboard-page">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <h1 className="title">ATMOS WELLNESS MONITOR </h1>

      <div className="dashboard-layout">
        {/* Team Wellness Section */}
        <div className="wellness-section">
          {teamData.length === 0 ? (
            <p className="empty">No data available</p>
          ) : (
            teamData.map((member) => {
              const lastPulse =
                member.pulses?.length
                  ? member.pulses[member.pulses.length - 1].value
                  : "-";
              const lastKudo =
                member.kudos?.length
                  ? member.kudos[member.kudos.length - 1].message
                  : null;

              return (
                <div key={member._id} className="card">
                  <div className="avatar">
                    {member.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="info">
                    <h3>{member.name}</h3>
                    <p>
                      <span className="highlight">Stress:</span>{" "}
                      {member.stressLevel}
                    </p>
                    <p>
                      <span className="highlight">Mood:</span> {member.mood}
                    </p>
                    <p>
                      <span className="highlight">Pulse:</span> {lastPulse} bpm
                    </p>
                    {lastKudo && (
                      <p>
                        <span className="highlight">Kudos:</span> {lastKudo} 👏
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
