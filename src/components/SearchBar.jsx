const SearchBar = ({ onSearchChange }) => {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search Student by Name..."
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;