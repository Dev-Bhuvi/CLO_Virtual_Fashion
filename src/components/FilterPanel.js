import React from "react";
import { FiSearch } from "react-icons/fi"; // 

export default function FilterPanel({ filters, setFilters, keyword, setKeyword, priceRange={priceRange},              // ✅ added
  setPriceRange={setPriceRange}, onReset }) {
  return (
    <aside className="filter-panel">
      {/* Search bar */}
      <div className="search-bar">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Find the items you're looking for"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      {/* Title */}
      <h3 className="section-title">Contents Filter</h3>

      {/* Pricing checkboxes */}
      <div className="filter-second">
      <div className="filter-group">
        <span className="filter-label">Pricing Option:</span>
        <label>
          <input
            type="checkbox"
            checked={filters.paid}
            onChange={(e) => setFilters((prev) => ({ ...prev, paid: e.target.checked }))}
          />{" "}
          Paid
        </label>
        <label>
          <input
            type="checkbox"
            checked={filters.free}
            onChange={(e) => setFilters((prev) => ({ ...prev, free: e.target.checked }))}
          />{" "}
          Free
        </label>
        <label>
          <input
            type="checkbox"
            checked={filters.viewOnly}
            onChange={(e) => setFilters((prev) => ({ ...prev, viewOnly: e.target.checked }))}
          />{" "}
          View Only
        </label>


    {filters.paid && ( 
        <div className="price-range">
    <span>
      ${priceRange[0]}
    </span>
    <input
      type="range"
      min="0"
      max="999"
      step="3"
      value={priceRange[0]}
      onChange={(e) =>
        setPriceRange([+e.target.value, priceRange[1]])
      }
    />
     <span>
      ${priceRange[1]}
    </span>
  </div>
   )} 
      </div>
   

      {/* Reset button */}
      <div className="restbtn">
      <button className="reset-btn" onClick={onReset}>
        RESET
      </button>
      </div>
      </div>
    </aside>
  );
}
