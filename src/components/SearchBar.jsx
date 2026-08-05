import { FaSearch } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <div className="search-box">

      <FaSearch className="search-icon" />

      <input
        type="text"
        placeholder="Search by First Name, Last Name, Email, Gender, Phone or Age..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    </div>
  );
}

export default SearchBar;