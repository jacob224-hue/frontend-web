import { useState } from "react";
import "./RepairBooking.css";

function RepairBooking() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    phoneBrand: "",
    phoneModel: "",
    repairType: "",
    problem: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your repair request has been received!");

    console.log("Repair Request:", formData);

    setFormData({
      fullName: "",
      phoneNumber: "",
      phoneBrand: "",
      phoneModel: "",
      repairType: "",
      problem: "",
    });
  };

  return (
    <section className="booking-section">
      <div className="booking-container">

        <div className="booking-heading">
          <span>HOME TOWN GEATES</span>
          <h1>Book a Phone Repair</h1>
          <p>Tell us about your phone problem and our technicians will assist you.</p>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="e.g. 07XXXXXXXX"
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Brand</label>
            <select
              name="phoneBrand"
              value={formData.phoneBrand}
              onChange={handleChange}
              required
            >
              <option value="">Select phone brand</option>
              <option>Apple</option>
              <option>Samsung</option>
              <option>Tecno</option>
              <option>Infinix</option>
              <option>Redmi</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Phone Model</label>
            <input
              type="text"
              name="phoneModel"
              value={formData.phoneModel}
              onChange={handleChange}
              placeholder="e.g. iPhone 13"
              required
            />
          </div>

          <div className="form-group">
            <label>Repair Type</label>
            <select
              name="repairType"
              value={formData.repairType}
              onChange={handleChange}
              required
            >
              <option value="">Select repair service</option>
              <option>Screen Replacement</option>
              <option>Battery Replacement</option>
              <option>Camera Repair</option>
              <option>Speaker Repair</option>
              <option>Charging Port Repair</option>
              <option>Water Damage Repair</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Describe the Problem</label>
            <textarea
              name="problem"
              value={formData.problem}
              onChange={handleChange}
              placeholder="Explain what is wrong with your phone..."
              rows="5"
              required
            />
          </div>

          <button type="submit" className="booking-submit">
            Submit Repair Request
          </button>

        </form>
      </div>
    </section>
  );
}

export default RepairBooking;