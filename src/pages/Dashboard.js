import { useEffect, useState } from "react";
import axios from "axios";
import { fetchJobs } from "../api/jobs";
import JobList from "../components/JobList";

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState(new Set());
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJobs();
    loadAppliedJobs();
  }, [search, location]);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const data = await fetchJobs(search, location);
      setJobs(data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadAppliedJobs = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) return;

    try {
      const res = await axios.get(
        `http://localhost:5000/api/applications/${userId}`
      );

      const ids = new Set(res.data.map((a) => a.jobId));
      setAppliedJobs(ids);
    } catch (err) {
      console.error("Error fetching applied jobs:", err);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>🔥 Open Jobs</h1>

      {/* Filters */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="Search role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          placeholder="Location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <JobList jobs={jobs} appliedJobs={appliedJobs} />
      )}
    </div>
  );
};

export default Dashboard;