function Filter({ category, setCategory }) {
  return (
    <select
      className="form-select"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    >
      <option value="All">All Categories</option>
      <option value="Mobile">Mobile</option>
      <option value="Laptop">Laptop</option>
      <option value="Accessories">Accessories</option>
    </select>
  );
}

export default Filter;