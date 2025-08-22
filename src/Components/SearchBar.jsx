import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";

const SearchBar = () => {
  const { setSearch } = useContext(AppContext);
  const [value, setValue] = useState("");

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => setSearch(value), 500);
    return () => clearTimeout(handler);
  }, [value]);

  return (
    <input
      type="text"
      placeholder="Search services..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};

export default SearchBar;
