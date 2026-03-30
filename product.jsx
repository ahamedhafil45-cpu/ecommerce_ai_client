import React, { useState } from "react";
import Navbar from "../components/Navbar";
import "./ProductsPage.css";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

function ProductsPage({ setCart }) {
  const [products] = useState([
    { name: "Apple", price: 120 },
    { name: "Milk", price: 50 },
    { name: "Bread", price: 40 },
  ]);

  const addToCart = (item) => {
    setCart(prev => [...prev, item]);
  };

  return (
    <>
      <Navbar />
      <div className="products">
        {products.map((p, i) => (
          <ProductCard key={i} product={p} addToCart={addToCart} />
        ))}
      </div>
    </>
  );
}
export default ProductsPage;