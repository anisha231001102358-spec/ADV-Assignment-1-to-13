import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import {
  fetchProducts, addToCart, removeFromCart,
  updateQuantity, clearCart, login, logout, addOrder
} from "./store";
import "./App.css";

function Home() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(state => state.products);
  const cart = useSelector(state => state.cart.items);
  const favorites = useSelector(state => state.auth.user);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="container">
      <h2>Our Products</h2>
      {loading && <p>Loading products...</p>}
      {error && <p>{error}</p>}
      <div className="products">
        {items.map(product => (
          <div className="product" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <button onClick={() => dispatch(addToCart(product))}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const navigate = useNavigate();
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      {items.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          {items.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <h3>{item.title}</h3>
                <p>${item.price}</p>
                <button onClick={() => dispatch(updateQuantity({
                  id: item.id, quantity: item.quantity - 1
                }))}>-</button>
                <span> {item.quantity} </span>
                <button onClick={() => dispatch(updateQuantity({
                  id: item.id, quantity: item.quantity + 1
                }))}>+</button>
                <button onClick={() => dispatch(removeFromCart(item.id))}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <h2>Total: ${total.toFixed(2)}</h2>
          <button onClick={() => navigate("/checkout")}>Checkout</button>
          <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
        </>
      )}
    </div>
  );
}

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const name = e.target.username.value.trim();
    if (!name) return;
    dispatch(login({ name }));
    navigate("/");
  };

  return (
    <div className="container login">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input name="username" placeholder="Enter your name" required />
        <input name="password" type="password" placeholder="Enter password" required />
        <button type="submit">Login</button>
      </form>
      <p>Demo login: enter any username and password.</p>
    </div>
  );
}

function Checkout() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const user = useSelector(state => state.auth.user);
  const navigate = useNavigate();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const placeOrder = () => {
    if (!user) {
      alert("Please login first.");
      navigate("/login");
      return;
    }
    if (items.length === 0) {
      alert("Your cart is empty.");
      navigate("/cart");
      return;
    }
    dispatch(addOrder({
      id: Date.now(),
      customer: user.name,
      products: items,
      total,
      date: new Date().toLocaleDateString()
    }));
    dispatch(clearCart());
    alert("Order placed successfully!");
    navigate("/orders");
  };

  return (
    <div className="container">
      <h2>Checkout</h2>
      <p>Customer: {user ? user.name : "Please login"}</p>
      <h3>Total: ${total.toFixed(2)}</h3>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}

function Orders() {
  const orders = useSelector(state => state.orders.items);

  return (
    <div className="container">
      <h2>Order History</h2>
      {orders.length === 0 ? <p>No orders yet.</p> :
        orders.map(order => (
          <div className="order" key={order.id}>
            <h3>Order #{order.id}</h3>
            <p>Customer: {order.customer}</p>
            <p>Date: {order.date}</p>
            <p>Total: ${order.total.toFixed(2)}</p>
          </div>
        ))
      }
    </div>
  );
}

function App() {
  const cart = useSelector(state => state.cart.items);
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <nav className="navbar">
        <h2>ShopRedux</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart ({count})</Link>
          <Link to="/orders">Orders</Link>
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button onClick={() => dispatch(logout())}>Logout</button>
            </>
          ) : <Link to="/login">Login</Link>}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </>
  );
}

export default App;