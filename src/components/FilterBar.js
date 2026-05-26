import React from 'react';

export default function FilterBar({ categories, categoryFilter, setCategoryFilter, statusFilters, setStatusFilters }) {
  const toggleStatus = (s) => {
    setStatusFilters(prev => ({ ...prev, [s]: !prev[s] }));
  };

  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Category</span>
        <select
          className="filter-select"
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <span className="filter-label">Status</span>
        <div className="status-checks">
          {['active', 'paused', 'discontinued'].map(s => (
            <label key={s} className="check-label">
              <input
                type="checkbox"
                checked={statusFilters[s]}
                onChange={() => toggleStatus(s)}
              />
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
