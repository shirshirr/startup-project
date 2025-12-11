import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Auto redirect if user is already logged in
  

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #f0f4ff, #e5ecff)",
      }}
    >
      <h1 style={{ fontSize: "3rem", color: "#4f46e5", marginBottom: "0.5rem" }}>
        StartWise
      </h1>
      <p style={{ color: "#555", marginBottom: "2rem" }}>
        Smarter startup–investor matching system
      </p>

      <button
        onClick={() => setShowPopup(true)}
        style={{
          padding: "12px 30px",
          backgroundColor: "#4f46e5",
          color: "white",
          fontWeight: "bold",
          border: "none",
          borderRadius: "25px",
          cursor: "pointer",
        }}
      >
        Get Started
      </button>

      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h3>Continue to Login?</h3>
            <button
              onClick={() => navigate("/login")}
              style={{
                marginRight: "10px",
                padding: "8px 20px",
                backgroundColor: "#4f46e5",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Yes
            </button>
            <button
              onClick={() => setShowPopup(false)}
              style={{
                padding: "8px 20px",
                backgroundColor: "#e5e7eb",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
