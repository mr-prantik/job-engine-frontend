import { useState } from "react";
import axios from "axios";

const AddJobForm = ({ refresh }) => {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
  });

  const userId = localStorage.getItem("userId");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1. create job manually
      const jobRes = await axios.post(
        "http://localhost:5000/api/jobs/manual",
        form
      );

      const jobId = jobRes.data._id;

      // 2. add to applications
      await axios.post(
        "http://localhost:5000/api/applications/update",
        {
          userId,
          jobId,
          status: "Applied",
        }
      );

      alert("Job added to dashboard 🚀");
      refresh();

      setForm({ title: "", company: "", location: "" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "20px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
    }}>
      <h3>Add Job Manually</h3>

      <input
        placeholder="Role"
        value={form.title}
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        placeholder="Company"
        value={form.company}
        onChange={(e) =>
          setForm({ ...form, company: e.target.value })
        }
      />

      <input
        placeholder="Location"
        value={form.location}
        onChange={(e) =>
          setForm({ ...form, location: e.target.value })
        }
      />

      <button type="submit">Add Job</button>
    </form>
  );
};

export default AddJobForm;