import React from "react";

export const AccountAndList = () => {
  return (
    <div className="accountListContainer">
      <li className="helloText">Hello, Xyz</li>
      <li className="nav-item dropdown dropdownSubContainer">
        <a
          className="dropdown-toggle dropdownText"
          href="./abc"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Account & Lists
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
