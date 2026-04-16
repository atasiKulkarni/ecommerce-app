import React,{useState,useRef,useEffect} from "react";
import search from "../../../Assets/searchIcon.png";

export const SearchProduct = () => {
  const data =[
    "All Categories",
    "Alexa Skills",
    "Amazon Devices",
    "Amazon Fashion",
    "Amazon Fresh",
    "Amazon Pharmacy",
    "Appliances",
    "Apps & Games",
    "Audible Audibooks",
    "Baby",
    "Beauty",
    "Books",
    "Car & Motorbike",
    "Clothing & Accessories",
    "Collectibles",   
    "Computer & Accessories",
    "Deals",
    "Electronics",
    "Furniture",
    "Garden & Outdoors",
    "Gift Cards",
    "Grocery & Gourmet Foods",
    "Health & Personal Care",
    "Home & Kitchen",
    "All Categories",
    "Alexa Skills",
    "Amazon Devices",
    "Amazon Fashion",
    "Amazon Fresh",
    "Amazon Pharmacy",
  ]

  const [focusedIndex, setFocusedIndex] = useState(-1);
  const dropdownRef = useRef(null);

   // Handle keyboard navigation
   const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      // Move focus down
      setFocusedIndex((prevIndex) => (prevIndex + 1) % data.length);
    } else if (e.key === "ArrowUp") {
      // Move focus up
      setFocusedIndex((prevIndex) => (prevIndex - 1 + data.length) % data.length);
    } else if (e.key === "Enter" && focusedIndex >= 0) {
      // Handle Enter key (Select focused item)
      window.location.href = "./abc";  // Redirect to appropriate link
    }
  };

  useEffect(() => {
    if (dropdownRef.current) {
      dropdownRef.current.focus();
    }
  }, [focusedIndex]);

  return (
    <div className="searchProductContainer">
      <li className="nav-item dropdown allCategoryDropdown">
        <a
          className="dropdown-toggle allCategoriesText"
          href="./abc"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          All Categories
        </a>
        
        <ul 
        className="dropdown-menu searchMenuContainer"
        ref={dropdownRef}
        onKeyDown={handleKeyDown}  // Attach keydown event handler
        tabIndex="0"  // Make ul focusable to capture key events
        >
          {data.map((item,index) =>
            (
              <li key={index}>
              <a                 
              className={`dropdown-item searchMenu ${index === focusedIndex ? "focused" : ""}`}
              // className="dropdown-item searchMenu" 
              href="./abc">
                {item}
              </a>
            </li>
            )
          )}
        </ul>
      </li>

      <form className="form_container">
        <input
          className="form-control"
          type="search"
          placeholder="Search Amazon.in"
          aria-label="Search"
          
        />
        <button
          className="btn btn-outline-success my-sm-0 searchIconContainer"
          type="submit"
        >
          <img src={search} alt="location" className="searchIcon" />
        </button>
      </form>
    </div>
  );
};
