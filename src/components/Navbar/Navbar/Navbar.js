import "./NavbarStyle.css";
import { NavbarLogo } from "./NavbarLogo";
import { UpdateAddress } from "./UpdateAddress";
import { SearchProduct } from "./SearchProduct";
import { LanguageSetting } from "./LanguageSetting";
import { AccountAndList } from "./AccountAndList";
import { ReturnsAndOrders } from "./ReturnsAndOrders";
import Cart from "./Cart";
import { SubNavbar } from "../SubNavbar/SubNavbar";
export const Navbar = () => {
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg navbarContainer"
        data-bs-theme="dark"
      >
        <div className="container-fluid">
          <NavbarLogo />

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto navbarSubContainer">
              <UpdateAddress />
              <SearchProduct />
              <LanguageSetting />
              <AccountAndList />
              <ReturnsAndOrders />
              <Cart />
            </ul>
          </div>
        </div>
      </nav>
      <SubNavbar />
    </div>
  );
};
