import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Filters = () => {
  const { filters, setFilters } = useContext(AppContext);

  return (
    <div className="filters">
      <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
        <option value="">All Categories</option>
        <option value="DJ">DJ</option>
        <option value="Photography">Photography</option>
        <option value="Catering">Catering</option>
      </select>

      <input type="number" placeholder="Min Price" onChange={e => setFilters({ ...filters, priceRange: [Number(e.target.value), filters.priceRange[1]] })} />
      <input type="number" placeholder="Max Price" onChange={e => setFilters({ ...filters, priceRange: [filters.priceRange[0], Number(e.target.value)] })} />

      <input type="number" placeholder="Min Rating" step="0.1" onChange={e => setFilters({ ...filters, rating: Number(e.target.value) })} />

      <input type="text" placeholder="Location" onChange={e => setFilters({ ...filters, location: e.target.value })} />
    </div>
  );
};

export default Filters;
