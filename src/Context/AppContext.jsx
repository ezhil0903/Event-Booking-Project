import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState(null);
  const [filters, setFilters] = useState({ category: "", priceRange: [0, 1000], rating: 0, location: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setServices([
        { id: 1, name: "DJ Mike", category: "DJ", price: 500, rating: 4.5, location: "NY", images: ["/dj1.jpg"], availability: ["2025-08-25"], reviews: [{id:1,user:"John",text:"Awesome!"}] },
        { id: 2, name: "Caterer Chef", category: "Catering", price: 800, rating: 4.8, location: "LA", images: ["/caterer1.jpg"], availability: ["2025-08-26"], reviews: [{id:1,user:"Alice",text:"Delicious!"}] },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <AppContext.Provider value={{ services, loading, selectedService, setSelectedService, filters, setFilters, search, setSearch }}>
      {children}
    </AppContext.Provider>
  );
};
