import React, { useState } from "react";

const BookingForm = ({ service, step, setStep }) => {
  const [form, setForm] = useState({ date: "", time: "", guests: 1, name: "", email: "" });

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = () => alert("Booking Confirmed!");

  return (
    <div className="booking-form">
      {step === 1 && (
        <div>
          <h3>Step 1: Date & Time</h3>
          <input type="date" name="date" value={form.date} onChange={handleChange} />
          <input type="time" name="time" value={form.time} onChange={handleChange} />
          <button onClick={handleNext}>Next</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <h3>Step 2: Guests</h3>
          <input type="number" name="guests" min="1" value={form.guests} onChange={handleChange} />
          <button onClick={handlePrev}>Back</button>
          <button onClick={handleNext}>Next</button>
        </div>
      )}
      {step === 3 && (
        <div>
          <h3>Step 3: Contact</h3>
          <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} />
          <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} />
          <button onClick={handlePrev}>Back</button>
          <button onClick={handleSubmit}>Confirm Booking</button>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
