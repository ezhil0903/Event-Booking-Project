import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const ServiceCard = ({ service }) => {
  const { setSelectedService } = useContext(AppContext);
  return (
    <div className="service-card" onClick={() => setSelectedService(service)}>
      <h3>{service.name}</h3>
      <p>{service.category} - ${service.price}</p>
      <p>Rating: {service.rating}</p>
    </div>
  );
};

export default ServiceCard;
