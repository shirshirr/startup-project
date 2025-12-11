import React, { useEffect, useState } from "react";
import API from "../api";
import CountUp from "react-countup";
import { FaUserFriends, FaRocket, FaCheckCircle } from "react-icons/fa";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalInvestors: 0,
    totalStartups: 0,
    matchedCount: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await API.get("/dashboard");
      setStats(prev => {
        const prevString = JSON.stringify(prev);
        const newString = JSON.stringify(res.data);
        return prevString === newString ? prev : res.data;
      });
      setLoading(false);
    } catch (err) {
      console.log("Dashboard API Error:", err.response || err);
      setError("Failed to load dashboard data");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading dashboard...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red", marginTop: "50px" }}>{error}</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📊 Dashboard</h2>
      <p style={styles.subtext}>Live overview of Investors and Startups</p>

      <div style={styles.cardContainer}>
        {/* Total Investors */}
        <div style={{ ...styles.card, borderLeft: "5px solid #007bff" }}>
          <div style={styles.cardContent}>
            <FaUserFriends size={40} color="#007bff" />
            <h3 style={styles.cardTitle}>Total Investors</h3>
            <CountUp end={stats.totalInvestors} duration={1.5} style={styles.cardValue} />
          </div>
        </div>

        {/* Total Startups */}
        <div style={{ ...styles.card, borderLeft: "5px solid #28a745" }}>
          <div style={styles.cardContent}>
            <FaRocket size={40} color="#28a745" />
            <h3 style={styles.cardTitle}>Total Startups</h3>
            <CountUp end={stats.totalStartups} duration={1.5} style={styles.cardValue} />
          </div>
        </div>

        {/* Matched Recommendations */}
        <div style={{ ...styles.card, borderLeft: "5px solid #ffc107" }}>
          <div style={styles.cardContent}>
            <FaCheckCircle size={40} color="#ffc107" />
            <h3 style={styles.cardTitle}>Matched Recommendations</h3>
            <CountUp end={stats.matchedCount} duration={1.5} style={styles.cardValue} />
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "#f5f7fa",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "10px",
    color: "#333",
  },
  subtext: {
    color: "#666",
    marginBottom: "40px",
    fontSize: "16px",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },
  card: {
    minWidth: "240px", // slightly wider for long text
    maxWidth: "300px",
    padding: "25px 20px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
    flex: "1 1 240px",
  },
  cardContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
  },
  cardTitle: {
    margin: 0,
    fontSize: "18px",
    textAlign: "center",
    wordWrap: "break-word",
    color: "#333",
  },
  cardValue: {
    fontSize: "28px",
    fontWeight: "bold",
    marginTop: "5px",
    color: "#333",
  },
};
