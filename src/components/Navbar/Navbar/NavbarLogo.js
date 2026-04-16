import React from 'react'
import image from "../../../Assets/amazon_logo.png";

export const NavbarLogo = () => {
  return (
    <div>
          <div className="navbar-brand" >
          <img
            src={image}
            height={30}
            alt="logo"
          />
        </div>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
    </div>
  )
}
