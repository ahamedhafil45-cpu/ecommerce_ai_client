import React from "react";
import Navbar from "../components/Navbar";
import "./cartpage.css";

function CartPage({ cart, setCart }) {

  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Navbar />
      <div className="cart">
        <h2>Cart</h2>

        {cart.map((item, index) => (
          <div key={index}>
            {item.name} - ₹{item.price}
            <button onClick={() => removeItem(index)}>Remove</button>
          </div>
        ))}

        <h3>Total: ₹{total}</h3>
      </div>
    </>
  );
}
export default CartPage;