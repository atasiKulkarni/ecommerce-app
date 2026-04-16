import React from "react";
import profile from "../../../Assets/userProfile.png";
import { IoIosArrowForward } from "react-icons/io";
import "../Sidebar/Sidebar.css";
export const Sidebar = () => {
  return (
    <div>
      <aside class="main-sidebar sidebar-dark-primary elevation-4 sidebarContainer">
        <div className="userProfileContainer">
          <img src={profile} alt="flag" className="profileImage" />

          <a href="index3.html" className="nav-link userName">
            Hello, Xyz
          </a>
        </div>

        <div class="sidebar">
          <nav>
            <ul
              class="nav nav-pills nav-sidebar flex-column listContainer"
              data-widget="treeview"
              role="menu"
              data-accordion="false"
            >
              <li class="nav-item">
                <a href="pages/widgets.html" class="nav-link menuHeading">
                  Trending
                </a>
              </li>

              <li class="nav-item">
                <a href="./abc" class="nav-link menuSubHeading">
                  Best Sellers
                </a>
              </li>
              <li class="nav-item">
                <a href="./abc" class="nav-link menuSubHeading">
                  New Releases
                </a>
              </li>

              <li class="nav-item">
                <a href="pages/gallery.html" class="nav-link menuSubHeading">
                  Movers and Shakers
                </a>
              </li>
            </ul>

            <ul
              class="nav nav-pills nav-sidebar flex-column listContainer"
              data-widget="treeview"
              role="menu"
              data-accordion="false"
            >
              <li class="nav-item">
                <a href="pages/widgets.html" class="nav-link menuHeading">
                  Digital Content and Devices
                </a>
              </li>

              <li class="nav-item">
                <a href="./abc" class="nav-link menuSubHeading">
                  Echo & Alexa
                </a>
                <IoIosArrowForward className="arrowIcon" />
              </li>
              <li class="nav-item">
                <a href="./abc" class="nav-link menuSubHeading">
                  Fire TV
                </a>
              </li>

              <li class="nav-item">
                <a href="pages/gallery.html" class="nav-link menuSubHeading">
                  Kindle E - Readers & eBooks
                </a>
              </li>

              <li class="nav-item">
                <a href="pages/gallery.html" class="nav-link menuSubHeading">
                  Audible Audiobooks
                </a>
              </li>

              <li class="nav-item">
                <a href="pages/gallery.html" class="nav-link menuSubHeading">
                  Amazon Prime Video
                </a>
              </li>

              <li class="nav-item">
                <a href="pages/gallery.html" class="nav-link menuSubHeading">
                  Amazon Prime Music
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </aside>
    </div>
  );
};
