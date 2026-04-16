import React from "react";
import cartIcon from "../../../Assets/cart.png"

export default function Cart() {
  return (
    <div className="cartContainer">
      <li className="itemCount">
      <p className="numberOfItem">3</p>
        <img className="cartIcon" src={cartIcon} alt="cart" />
      </li>
    
      <li className="nav-item dropdown">
     
        <a
          className="dropdownText"
          href="./abc"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Cart
        </a>
      </li>
    </div>
  );
}
