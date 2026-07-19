function SearchBar({ search, setSearch }) {
  return (
    <input
      className="form-control"
      type="text"
      placeholder="Search Product"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;