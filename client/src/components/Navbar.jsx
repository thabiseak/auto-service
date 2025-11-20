import { useState } from "react";
import logo from "../assets/photos/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const token = localStorage.getItem("token");

  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-10">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <div className="navbar-logo">
          <img src={logo} alt="Logo" className="h-10" />
        </div>

        <div
          className={`navbar-links flex space-x-4 ${
            isMenuOpen ? "block" : "hidden"
          } md:flex`}
        >
          <Link to="/" className="nav-link-item">
            Home
          </Link>
          {token && (
            <Link to="/bookings" className="nav-link-item">
              Bookings
            </Link>
          )}
          <Link to="/servicepage" className="nav-link-item">
            Services
          </Link>
          <Link to="/offerpage" className="nav-link-item">
            Offers
          </Link>
          {token && (
            <Link to="/store" className="nav-link-item">
              Store
            </Link>
          )}
          {token && (
            <Link to="/contactus" className="nav-link-item">
              Contact
            </Link>
          )}
        </div>

        <div className="navbar-menu md:hidden" onClick={toggleMenu}>
          <div className={`menu-icon ${isMenuOpen ? "open" : ""}`}>
            <div className="bar1 bg-gray-700"></div>
            <div className="bar2 bg-gray-700"></div>
            <div className="bar3 bg-gray-700"></div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
