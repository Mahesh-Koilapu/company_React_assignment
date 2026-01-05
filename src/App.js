
import React, { useState, createContext } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import Account from "./pages/Account";
import ContactUs from "./pages/ContactUs";
import "./App.css";

export const CartContext = createContext();

function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const changeQuantity = (productId, amount) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, changeQuantity }}>
      <div className="app">
          <Header />
          
          <button
            style={{ position: 'fixed', top: 20, right: 20, zIndex: 1000 }}
            onClick={() => setCartOpen(true)}
          >
            🛒 Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </button>

          {cartOpen && (
            <div style={{
              position: 'fixed', top: 0, right: 0, width: 350, height: '100%', background: '#fff', boxShadow: '-2px 0 8px rgba(0,0,0,0.15)', zIndex: 2000, padding: 24, overflowY: 'auto'
            }}>
              <h2>Your Cart</h2>
              <button style={{ position: 'absolute', top: 10, right: 10 }} onClick={() => setCartOpen(false)}>Close</button>
              {cart.length === 0 ? (
                <p>Your cart is empty.</p>
              ) : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {cart.map(item => (
                    <li key={item.id} style={{ marginBottom: 16, borderBottom: '1px solid #eee', paddingBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <img src={item.image} alt={item.title} style={{ width: 50, height: 50, objectFit: 'contain', marginRight: 12 }} />
                        <div style={{ flex: 1 }}>
                          <div>{item.title}</div>
                          <div>${item.price.toFixed(2)}</div>
                          <div>
                            <button onClick={() => changeQuantity(item.id, -1)}>-</button>
                            <span style={{ margin: '0 8px' }}>{item.quantity}</span>
                            <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} style={{ color: 'red', marginTop: 4 }}>Remove</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {cart.length > 0 && (
                <div style={{ marginTop: 24, fontWeight: 'bold' }}>
                  Total: ${cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}
                </div>
              )}
            </div>
          )}

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Home />} />
            <Route path="/account" element={<Account />} />
            <Route path="/contact" element={<ContactUs />} />
          </Routes>

          <Footer />
        </div>
    </CartContext.Provider>
  );
}

export default App;
