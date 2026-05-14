"use client";
import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import CartSidebar from "./components/CartSidebar";

export default function Home() {
  const [showBooking, setShowBooking] = useState(false);

  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.name === item.name);
      if (existing) return prev.map((c) => c.name === item.name ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
    setShowCart(true);
  };

  const removeFromCart = (name) => setCart((prev) => prev.filter((c) => c.name !== name));
  const updateQty = (name, delta) =>
    setCart((prev) => prev.map((c) => c.name === name ? { ...c, qty: Math.max(1, c.qty + delta) } : c));

  const cartTotal = cart.reduce((sum, c) => sum + parseFloat(c.price.replace("£", "")) * c.qty, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header
        cartCount={cartCount}
        onCartOpen={() => setShowCart(true)}
        mobileNavOpen={mobileNavOpen}
        onMobileToggle={() => setMobileNavOpen((o) => !o)}
      />
      <Hero onBookingOpen={() => setShowBooking(true)} />
      <Menu onAddToCart={addToCart} />
      <About />
      <Contact />
      <Footer />

      {showBooking && (
        <BookingModal onClose={() => setShowBooking(false)} />
      )}

      {showCart && (
        <CartSidebar
          cart={cart}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onClose={() => setShowCart(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onClear={() => setCart([])}
        />
      )}
    </div>
  );
}
