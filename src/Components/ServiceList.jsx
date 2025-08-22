import React, { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";
import ServiceCard from "./ServiceCard";
import Filters from "./Filters";
import SearchBar from "./SearchBar";

const ServiceList = () => {
  const { services, loading, filters, search } = useContext(AppContext);

  const filteredServices = useMemo(() => {
    return services.filter(service =>
      service.name.toLowerCase().includes(search.toLowerCase()) &&
      (filters.category ? service.category === filters.category : true) &&
      service.price >= filters.priceRange[0] &&
      service.price <= filters.priceRange[1] &&
      service.rating >= filters.rating &&
      (filters.location ? service.location === filters.location : true)
    );
  }, [services, filters, search]);

  if (loading) return <p>Loading services...</p>;

  return (
    <div>
      <SearchBar />
      <Filters />
      <div className="service-grid">
        {filteredServices.length === 0 ? <p>No services found.</p> : filteredServices.map(s => <ServiceCard key={s.id} service={s} />)}
      </div>
    </div>
  );
};

export default ServiceList;
