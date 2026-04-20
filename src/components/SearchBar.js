const SearchBar = ({ onSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search jobs..."
      onChange={(e) => onSearch(e.target.value)}
      style={{
        width: "100%",
        padding: "10px",
        marginBottom: "20px",
        borderRadius: "8px",
        border: "1px solid #ccc"
      }}
    />
  );
};

export default SearchBar;