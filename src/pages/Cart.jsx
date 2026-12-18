import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cart, removeFromCart, totalItems, totalPrice } = useCart();

  return (
    <section className="cart-page">
      <h1>My Shopping Cart</h1>

      <p>{totalItems} item(s) in your cart</p>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <p>Explore our store and add your favourite products.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.name}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <p>UGX {item.price.toLocaleString("en-US")}</p>
                  <p>Quantity: {item.quantity}</p>

                  <button onClick={() => removeFromCart(item.name)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h2>Order Summary</h2>
            <h3>
              Total: UGX {totalPrice.toLocaleString("en-US")}
            </h3>
            <button>Proceed to Checkout</button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;