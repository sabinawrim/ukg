import React from "react";

function SearchSortBar({ search, setSearch, sortOrder, setSortOrder }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <input type="text" className="form-control w-50" placeholder="Search task..." value={search} onChange={(e) => setSearch(e.target.value)} />

      <select className="form-select w-25" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="asc">Sort by Deadline (Asc)</option>
        <option value="desc">Sort by Deadline (Desc)</option>
      </select>
    </div>
  );
}

export default SearchSortBar;
