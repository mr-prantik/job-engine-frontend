import { useEffect, useState } from "react";
import axios from "axios";
import KanbanBoard from "../components/KanbanBoard";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#2563eb", "#f59e0b", "#8b5cf6", "#16a34a", "#ef4444"];

const MyDashboard = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      window.location.href = "/login";
      return;
    }

    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/applications/${userId}`
      );
      setApps(res.data);
    } catch (err) {
      console.error("Error loading applications:", err);
    } finally {
      setLoading(false);
    }
  };

  const getChartData = () => {
    const map = {};
    apps.forEach((a) => {
      map[a.status] = (map[a.status] || 0) + 1;
    });

    return Object.keys(map).map((key) => ({
      name: key,
      value: map[key],
    }));
  };

  const chartData = getChartData();

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

  return (
    <div
      style={{
        maxWidth: "1200px",
        margin: "auto",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        📊 My Dashboard
      </h1>

      {/* Chart */}
      <div
        style={{
          width: "100%",
          height: "300px",
          marginBottom: "30px",
          background: "#fff",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        <h3>Application Breakdown</h3>

        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Manual Job Form */}
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "30px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>Add Job Manually</h3>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <input
            placeholder="Role"
            style={{
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ddd",
              flex: "1",
              minWidth: "150px",
            }}
          />

          <input
            placeholder="Company"
            style={{
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ddd",
              flex: "1",
              minWidth: "150px",
            }}
          />

          <input
            placeholder="Location"
            style={{
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #ddd",
              flex: "1",
              minWidth: "150px",
            }}
          />

          <button
            style={{
              padding: "8px 16px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Add Job
          </button>
        </div>
      </div>

      {/* Kanban */}
      <KanbanBoard apps={apps} refresh={loadApplications} />
    </div>
  );


};

export default MyDashboard;