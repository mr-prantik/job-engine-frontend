const Filters = ({ onSearch, onLocation }) => {
  return (
    <div style={{
      display: "flex",
      gap: "10px",
      marginBottom: "20px",
      justifyContent: "center"
    }}>
      <input
        placeholder="Search role (e.g. Software Engineer)"
        onChange={(e) => onSearch(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />

      <input
        placeholder="Location (e.g. India)"
        onChange={(e) => onLocation(e.target.value)}
        style={{ padding: "10px", width: "200px" }}
      />
    </div>
  );
};

export default Filters;