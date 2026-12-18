import "./Categories.css";
import {
  FiSmartphone,
  FiWatch,
  FiHeadphones,
  FiBatteryCharging,
  FiTool,
} from "react-icons/fi";

const categories = [
  { name: "iPhones", icon: <FiSmartphone /> },
  { name: "Samsung", icon: <FiSmartphone /> },
  { name: "Tecno", icon: <FiSmartphone /> },
  { name: "Infinix", icon: <FiSmartphone /> },
  { name: "Accessories", icon: <FiHeadphones /> },
  { name: "Smart Watches", icon: <FiWatch /> },
  { name: "Power Banks", icon: <FiBatteryCharging /> },
  { name: "Phone Repairs", icon: <FiTool /> },
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="categories-heading">
        <span>EXPLORE OUR STORE</span>
        <h2>Shop by Category</h2>
        <p>Find the right devices and accessories for your needs.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <div className="category-icon">{category.icon}</div>
            <h3>{category.name}</h3>
            <span>Explore →</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;