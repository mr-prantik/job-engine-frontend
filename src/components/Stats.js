import { useEffect, useState } from "react";
import axios from "axios";

const Stats = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const res = await axios.get("http://localhost:5000/api/analytics");
    setStats(res.data);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>📊 Your Progress</h3>
      {stats.map((s) => (
        <p key={s._id}>
          {s._id}: {s.count}
        </p>
      ))}
    </div>
  );
};

export default Stats;