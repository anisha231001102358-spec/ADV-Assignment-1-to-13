import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

const products = [
  { id: 1, name: "Headphones", price: 1499, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
  { id: 2, name: "Smart Watch", price: 1999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
  { id: 3, name: "Running Shoes", price: 2499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
  { id: 4, name: "Backpack", price: 999, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  const addToCart = (product) => {
    const found = cart.find((item) => item.id === product.id);

    if (found) {
      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increase = (id) => {
    setCart(cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrease = (id) => {
    setCart(cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    ).filter((item) => item.quantity > 0));
  };

  const remove = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const discountAmount = subtotal * discount / 100;
  const gst = (subtotal - discountAmount) * 0.18;
  const total = subtotal - discountAmount + gst;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "SAVE10") {
      setDiscount(10);
      setMessage("10% discount applied successfully!");
    } else if (coupon.trim().toUpperCase() === "SAVE20") {
      setDiscount(20);
      setMessage("20% discount applied successfully!");
    } else {
      setDiscount(0);
      setMessage("Invalid coupon code!");
    }
  };

  const money = (amount) => "₹" + amount.toFixed(2);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      <header className="header">
        <h2>ShopEasy</h2>
        <nav>
          <Link to="/">Products</Link>
          <Link to="/cart">Cart ({cartCount})</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={
          <main className="container">
            <h1>Our Products</h1>
            <p className="subtitle">Choose your favourite products</p>

            <div className="product-grid">
              {products.map((product) => (
                <div className="product-card" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p className="price">{money(product.price)}</p>
                  <button onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </main>
        } />

        <Route path="/cart" element={
          <main className="container">
            <h1>Shopping Cart</h1>

            {cart.length === 0 ? (
              <p className="empty">Your cart is empty.</p>
            ) : (
              <div className="cart-layout">
                <section>
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="item-info">
                        <h3>{item.name}</h3>
                        <p>{money(item.price)}</p>

                        <div className="quantity">
                          <button onClick={() => decrease(item.id)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => increase(item.id)}>+</button>
                        </div>

                        <button className="remove" onClick={() => remove(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </section>

                <section className="summary">
                  <h2>Order Summary</h2>
                  <p>Subtotal: {money(subtotal)}</p>

                  <div className="coupon">
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Coupon code"
                    />
                    <button onClick={applyCoupon}>Apply</button>
                  </div>

                  <p className="message">{message}</p>
                  <p>Discount: -{money(discountAmount)}</p>
                  <p>GST (18%): {money(gst)}</p>
                  <hr />
                  <h3>Grand Total: {money(total)}</h3>
                </section>
              </div>
            )}
          </main>
        } />
      </Routes>

      <footer>© 2026 ShopEasy | Online Shopping Cart</footer>
    </BrowserRouter>
  );
}

export default App;