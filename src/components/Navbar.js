import { Link } from "react-router-dom";

const Navbar = () => {
  const userId = localStorage.getItem("userId");

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 30px",
      background: "rgba(255,255,255,0.6)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid #eee"
    }}>
      <h2>🚀 Job Digest</h2>

      <div>
        <Link to="/jobs" style={{ marginRight: "15px" }}>
          Open Jobs
        </Link>

        {userId && (
          <Link to="/dashboard" style={{ marginRight: "15px" }}>
            Dashboard
          </Link>
        )}

        {userId ? (
          <button onClick={() => {
            localStorage.removeItem("userId");
            window.location.href = "/jobs";
          }}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: "10px" }}>
              Login
            </Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;