import React from "react";
import flag from "../../../Assets/flag.png";
export const LanguageSetting = () => {
  return (
    <div className="languageContainer d-flex">
      <li>
        <img src={flag} alt="flag" className="imageContainer" />
      </li>
      <li className="nav-item dropdown dropdownSubContainer">
        <a
          className="dropdown-toggle dropdownText"
          href="./abc"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          EN
        </a>
        <ul className="dropdown-menu dropdownMenuItem">
          <li>
            <a className="dropdown-item" href="./abc">
              Action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="./abc">
              Another action
            </a>
          </li>
          <li>
            <hr className="dropdown-divider" />
          </li>
          <li>
            <a className="dropdown-item" href="./abc">
              Something else here
            </a>
          </li>
        </ul>
      </li>
    </div>
  );
};
