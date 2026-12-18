import { Link } from "react-router-dom";
import {
  FiSmartphone,
  FiBattery,
  FiCamera,
  FiVolume2,
  FiTool,
  FiDroplet
} from "react-icons/fi";

import "./RepairServices.css";

const services = [
  {
    name: "Screen Replacement",
    description: "Professional replacement of damaged or cracked phone screens.",
    icon: <FiSmartphone />
  },
  {
    name: "Battery Replacement",
    description: "Replace weak batteries and restore battery performance.",
    icon: <FiBattery />
  },
  {
    name: "Camera Repair",
    description: "Fix damaged front and rear phone cameras.",
    icon: <FiCamera />
  },
  {
    name: "Speaker Repair",
    description: "Repair microphone, speaker and sound problems.",
    icon: <FiVolume2 />
  },
  {
    name: "Charging Port Repair",
    description: "Fix charging problems and damaged charging ports.",
    icon: <FiTool />
  },
  {
    name: "Water Damage Repair",
    description: "Professional inspection and repair of liquid-damaged phones.",
    icon: <FiDroplet />
  }
];

function RepairServices() {
  return (
    <section className="repair-section">

      <div className="repair-heading">
        <span>PROFESSIONAL PHONE CARE</span>
        <h2>Our Phone Repair Services</h2>
        <p>
          Having problems with your phone?
          Our technicians are ready to help.
        </p>
      </div>

      <div className="repair-grid">
        {services.map((service, index) => (
          <div className="repair-card" key={index}>

            <div className="repair-icon">
              {service.icon}
            </div>

            <h3>{service.name}</h3>

            <p>{service.description}</p>

            <Link to="/repairs">
              Request Repair →
            </Link>

          </div>
        ))}
      </div>

    </section>
  );
}

export default RepairServices;