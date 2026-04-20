import axios from "axios";
import { useState, useEffect } from "react";

const JobCard = ({ job, isApplied }) => {
  const [applied, setApplied] = useState(false);

  // sync with backend state
  useEffect(() => {
    setApplied(isApplied);
  }, [isApplied]);

  const handleApply = async () => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Please login first");
      window.location.href = "/login";
      return;
    }

    const confirmApply = window.confirm("Did you apply to this job?");
    if (!confirmApply) return;

    try {
      await axios.post("http://localhost:5000/api/applications/update", {
        userId,
        jobId: job._id,
        status: "Applied",
      });

      setApplied(true); // instant UI update
    } catch (err) {
      console.error(err);
    }
  };

  return (
    // <div style={{
    //   background: "#fff",
    //   padding: "20px",
    //   borderRadius: "12px",
    //   marginBottom: "15px",
    //   boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    // }}>
    <div
      style={{
        background: "rgba(255,255,255,0.9)",
        padding: "12px",
        marginBottom: "10px",
        borderRadius: "12px",
        transition: "0.2s",
        cursor: "pointer"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >

      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p style={{ color: "#666" }}>{job.location}</p>

      <button
        onClick={handleApply}
        disabled={applied}
        style={{
          marginTop: "10px",
          padding: "8px 15px",
          background: applied ? "green" : "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: applied ? "not-allowed" : "pointer",
        }}
      >
        {applied ? "Applied ✅" : "Apply"}
      </button>
    </div>
  );
};

export default JobCard;
