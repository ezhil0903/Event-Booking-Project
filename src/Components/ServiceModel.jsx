import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import BookingForm from "./BookingForm";

const ServiceModal = () => {
  const { selectedService, setSelectedService } = useContext(AppContext);
  const [step, setStep] = useState(1);

  if (!selectedService) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <button onClick={() => setSelectedService(null)}>Close</button>
        <h2>{selectedService.name}</h2>
        <div className="carousel">
          {selectedService.images.map((img, idx) => (
            <img key={idx} src={img} alt={selectedService.name} />
          ))}
        </div>
        <p>Category: {selectedService.category}</p>
        <p>Price: ${selectedService.price}</p>
        <p>Rating: {selectedService.rating}</p>
        <p>Location: {selectedService.location}</p>
        <BookingForm service={selectedService} step={step} setStep={setStep} />
      </div>
    </div>
  );
};

export default ServiceModal;
