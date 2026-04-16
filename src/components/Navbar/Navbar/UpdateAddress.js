import React from 'react'
import location from "../../../Assets/location.png";

export const UpdateAddress = () => {
  return (
    <div> 
          <li className='nav-item updateAddressContainer'>
              <div className="navContainer">
                <img src={location} alt="location" className="locationIcon"/>
                <div className="addressContainer">
                <p className="addressText">Delivering to Xyz</p>
                <p className="updateLocation">Pune 411036</p>
                </div>
              </div>
            </li>
    </div>

  )
}
