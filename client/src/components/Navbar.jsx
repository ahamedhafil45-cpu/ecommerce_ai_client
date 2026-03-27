import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1>GroceryStore</h1>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/cart">Cart</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
