const STATUSES = ["Applied", "OA", "Interview", "Offer", "Rejected"];

const STATUS_COLORS = {
  Applied: "#2563eb",
  OA: "#f59e0b",
  Interview: "#8b5cf6",
  Offer: "#16a34a",
  Rejected: "#ef4444",
};

const KanbanBoard = ({ apps, refresh }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "16px",
      }}
    >
      {STATUSES.map((status) => (
        <div
          key={status}
          style={{
            background: "#f9fafb",
            borderRadius: "12px",
            padding: "12px",
            minHeight: "300px",
          }}
        >
          {/* Column Title */}
          <h3
            style={{
              textAlign: "center",
              color: STATUS_COLORS[status],
              marginBottom: "12px",
              fontWeight: "600",
            }}
          >
            {status}
          </h3>

          {/* Cards */}
          {apps
            .filter((app) => app.status === status)
            .map((app) => (
              <div
                key={app._id}
                style={{
                  background: "#fff",
                  padding: "12px",
                  marginBottom: "10px",
                  borderRadius: "10px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <h4 style={{ margin: "5px 0" }}>
                  {app.job?.title}
                </h4>

                <p style={{ fontSize: "14px", color: "#666" }}>
                  {app.job?.company}
                </p>

                {/* Status Buttons */}
                <div style={{ marginTop: "8px", display: "flex", flexWrap: "wrap", gap: "4px" }}>
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => refresh(app.jobId, s)}
                      style={{
                        padding: "4px 6px",
                        fontSize: "11px",
                        borderRadius: "6px",
                        border: "none",
                        background:
                          s === status ? STATUS_COLORS[s] : "#e5e7eb",
                        color: s === status ? "#fff" : "#000",
                        cursor: "pointer",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;












