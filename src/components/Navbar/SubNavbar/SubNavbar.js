import "../SubNavbar/SubNavbarStyle.css";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { IoCloseOutline } from "react-icons/io5";
import { Sidebar } from "../Sidebar/Sidebar";

export const SubNavbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="menu-wrapper">
      <nav
        className="navbar navbar-expand-lg headerMenuContainer"
        data-bs-theme="dark"
      >
        <div className="container-fluid">
          <ul class="navbar-nav">
            <li class="nav-item">
              <FontAwesomeIcon
                icon={faBars}
                color="white"
                onClick={toggleSidebar}
                className="fa-lg"
              />
            </li>
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                All
              </a>
            </li>

            <li className="nav-item dropdown dropdownSubContainer">
              <a
                className="dropdown-toggle dropdownText menuText"
                href="./abc"
                role="button"
                aria-expanded="false"
              >
                Fresh
              </a>
              <ul className="dropdown-menu dropdownMenuItem">
                <li>
                  <a className="dropdown-item" href="./abc">
                    Shop groceries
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
                    Shop all groceries on Amazon
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                MX Player
              </a>
            </li>
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                Sell
              </a>
            </li>
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                Best Sellers
              </a>
            </li>
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                Today's Deal
              </a>
            </li>
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                Mobiles
              </a>
            </li>
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                Electronics
              </a>
            </li>

            <li className="nav-item dropdown dropdownSubContainer">
              <a
                className="dropdown-toggle dropdownText menuText"
                href="./abc"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Prime
              </a>
              <ul className="dropdown-menu">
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
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                Home & Kitchen
              </a>
            </li>
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                Customer Service
              </a>
            </li>
            <li className="nav-item">
              <a
                class="nav-link menuText"
                data-widget="navbar-search"
                href="./abc"
                role="button"
              >
                Fashion
              </a>
            </li>
          </ul>
        </div>
      </nav>
      {/* Overlay for background blur */}
      {isSidebarOpen && (
        <div className="overlay" onClick={toggleSidebar}>
          <IoCloseOutline color="white" className="closeIcon" />
        </div>
      )}

      {isSidebarOpen && <Sidebar />}
    </div>
  );
};
