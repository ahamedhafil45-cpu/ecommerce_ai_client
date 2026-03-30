import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./HomePage.css";

function HomePage() {
  const categories = [
    "Fruits", "Vegetables", "Dairy", "Snacks",
    "Beverages", "Bakery", "Frozen Foods", "Meat",
    "Rice & Pulses", "Spices", "Oils", "Personal Care",
    "Beauty", "Baby Care", "Cleaning", "Kitchen",
    "Organic", "Offers"
  ];

  const products = [
    { name: "Apple", price: 120 },
    { name: "Milk", price: 50 },
    { name: "Bread", price: 40 },
    { name: "Rice", price: 80 }
  ];

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="hero">
        <h1>Fresh Groceries Delivered Fast 🚀</h1>
        <p>Shop your daily needs at best prices</p>
        <button>Shop Now</button>
      </div>

      {/* CATEGORIES */}
      <h2 className="title">Shop by Categories</h2>
      <div className="grid">
        {categories.map((item, index) => (
          <div key={index} className="card">
            {item}
          </div>
        ))}
      </div>

      {/* FEATURED PRODUCTS */}
      <h2 className="title">Featured Products</h2>
      <div className="products">
        {products.map((item, index) => (
          <div key={index} className="product-card">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* OFFER BANNER */}
      <div className="offer">
        <h2>🔥 Special Offer: 50% OFF</h2>
        <p>On selected items today</p>
      </div>

      <Footer />
    </>
  );
}

export default HomePage;