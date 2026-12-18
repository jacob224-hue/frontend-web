import "./FeaturedProducts.css";
import { useCart } from "../context/CartContext";

const products = [
  {
    name: "iPhone 13",
    category: "Apple Smartphone",
    price: 1850000,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
  },
  {
    name: "Samsung Galaxy",
    category: "Samsung Smartphone",
    price: 1200000,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
  },
  {
    name: "Wireless Headphones",
    category: "Phone Accessories",
    price: 85000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    name: "Smart Watch",
    category: "Wearable Technology",
    price: 150000,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
  },
];

function FeaturedProducts() {
  const { addToCart } = useCart();

  return (
    <section className="featured-section">
      <div className="featured-heading">
        <span>OUR COLLECTION</span>
        <h2>Featured Products</h2>
        <p>Discover quality phones and accessories at great prices.</p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.name}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">
              <p className="product-category">{product.category}</p>
              <h3>{product.name}</h3>

              <h4>
                UGX {product.price.toLocaleString("en-US")}
              </h4>

              <button
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;