import React, { useState } from "react";
import "./Account.css";

const Account = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userData, setUserData] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setUserData({ email, name: email.split("@")[0] });
      setIsLoggedIn(true);
      setEmail("");
      setPassword("");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);
  };

  return (
    <main className="account">
      <div className="container">
        <h1 className="account__title">My Account</h1>

        {!isLoggedIn ? (
          <div className="account__login">
            <h2>Login to Your Account</h2>
            <form onSubmit={handleLogin} className="account__form">
              <div className="account__form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="account__form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button type="submit" className="account__btn">
                Login
              </button>
            </form>

            <p className="account__signup-text">
              Don't have an account? <a href="#signup">Sign up here</a>
            </p>
          </div>
        ) : (
          <div className="account__profile">
            <h2>Welcome, {userData.name}!</h2>
            <div className="account__info">
              <p><strong>Email:</strong> {userData.email}</p>
              <p><strong>Member Since:</strong> {new Date().toLocaleDateString()}</p>
            </div>

            <div className="account__sections">
              <section className="account__section">
                <h3>Recent Orders</h3>
                <p className="account__empty">No orders yet</p>
              </section>

              <section className="account__section">
                <h3>Shipping Address</h3>
                <p className="account__empty">No address saved</p>
              </section>

              <section className="account__section">
                <h3>Payment Methods</h3>
                <p className="account__empty">No payment methods saved</p>
              </section>
            </div>

            <button onClick={handleLogout} className="account__logout-btn">
              Logout
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default Account;
