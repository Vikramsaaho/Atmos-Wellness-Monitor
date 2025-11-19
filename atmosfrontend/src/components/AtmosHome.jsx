import React from "react";
import { useNavigate } from "react-router-dom";

export default function AtmosHome() {
  const navigate = useNavigate();

  return (
    <>
      {/* Inline CSS */}
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
          background: url('/atmos.jpg') no-repeat center center/cover;
          background-attachment: fixed;
          color: white;
        }

        .overlay {
          width: 100%;
          height: 100vh;
          backdrop-filter: brightness(0.45) blur(1px);
        }

        .navbar {
          width: 100%;
          background: rgba(0, 0, 0, 0.65);
          color: white;
          padding: 16px 24px;
          display: flex;
          justify-content: center;
          align-items: center;
          position: fixed;
          top: 0;
          left: 0;
          box-shadow: 0 2px 8px rgba(0,0,0,0.4);
          backdrop-filter: blur(6px);
          font-size: 22px;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .main-container {
          margin-top: 120px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 20px;
        }

        .title {
          font-size: 36px;
          font-weight: 800;
          margin-bottom: 18px;
        }

        .subtitle {
          font-size: 18px;
          color: #ddd;
          max-width: 650px;
          line-height: 1.7;
          margin-bottom: 35px;
        }

        .action-btn {
          background: #1a73e8;
          padding: 14px 22px;
          border: none;
          border-radius: 8px;
          color: white;
          font-size: 18px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s ease;
          box-shadow: 0 0 12px rgba(26,115,232,0.7);
        }

        .action-btn:hover {
          background: #0f5ad1;
          box-shadow: 0 0 18px rgba(26,115,232,1);
        }

      `}</style>

      <div className="overlay">
        {/* Navbar */}
       

        {/* Content */}
        <div className="main-container">
          <h1 className="title">Welcome to Atmos Wellness Monitor</h1>

          <p className="subtitle">
            Track stress, mood, pulse, and kudos in real-time.  
            Submit your daily wellness information to help maintain team balance and well-being.
          </p>

          {/* Button moved BELOW text */}
          <button className="action-btn" onClick={() => navigate("/wellness")}>
            Add Wellness Data
          </button>
        </div>
      </div>
    </>
  );
}
