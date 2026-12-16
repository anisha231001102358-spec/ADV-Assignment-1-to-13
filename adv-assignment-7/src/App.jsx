import { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState(
    localStorage.getItem("savedUsername") || ""
  );
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [token, setToken] = useState(
    localStorage.getItem("authToken") || sessionStorage.getItem("authToken") || ""
  );
  const [error, setError] = useState("");

  const passwordStrength = () => {
    if (!password) return "";
    if (password.length < 6) return "Weak";
    if (password.length >= 8 && /[A-Z]/.test(password) &&
        /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) {
      return "Strong";
    }
    return "Medium";
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    // Simulated JWT token for this assignment
    const fakeToken = "JWT-" + btoa(username + "-" + Date.now());

    if (remember) {
      localStorage.setItem("authToken", fakeToken);
      localStorage.setItem("savedUsername", username);
      sessionStorage.removeItem("authToken");
    } else {
      sessionStorage.setItem("authToken", fakeToken);
      localStorage.removeItem("authToken");
      localStorage.removeItem("savedUsername");
    }

    setToken(fakeToken);
    setPassword("");
    setError("");
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("savedUsername");
    sessionStorage.removeItem("authToken");
    setToken("");
    setPassword("");
    setUsername("");
    setRemember(false);
  };

  // Protected Dashboard
  if (token) {
    return (
      <div className="dashboard">
        <nav className="navbar">
          <h2>My Dashboard</h2>
          <button onClick={handleLogout}>Logout</button>
        </nav>

        <div className="welcome-card">
          <h1>Welcome, {username || localStorage.getItem("savedUsername") || "User"}!</h1>
          <p>You have successfully logged in.</p>
          <h3>Protected Dashboard</h3>
          <p>Your authentication is successful.</p>
          <p className="token">JWT Token: {token}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleLogin}>
        <h1>Login</h1>
        <p className="subtitle">Authentication System</p>

        <label>Username</label>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {password && (
          <p className={`strength ${passwordStrength().toLowerCase()}`}>
            Password Strength: {passwordStrength()}
          </p>
        )}

        <label className="remember">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Remember Me
        </label>

        {error && <p className="error">{error}</p>}

        <button className="login-button" type="submit">
          Login
        </button>

        <p className="note">
          Demo: Enter any username and password to login.
        </p>
      </form>
    </div>
  );
}

export default App;