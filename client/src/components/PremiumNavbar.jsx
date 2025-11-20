import "./PremiumNavbar.css";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/photos/logo.png";
import { IoNotificationsSharp } from "react-icons/io5";
import { Button } from "./ui";
import Swal from "sweetalert2";

const PremiumNavbar = ({ notification = [], showModal, setShowModal, user, setUser, onToggleSidebar }) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignup = () => navigate("/signupoption");
  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, logout!",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.clear();
        navigate("/");
        setUser && setUser(null);
      }
    });
  };
  const toggleModal = () => setShowModal && setShowModal(!showModal);

  return (
    <header className={`premium-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        <button className="sidebar-toggle-btn" onClick={onToggleSidebar}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12h14M3 6h14" />
          </svg>
        </button>
        <img className="header-logo" src={Logo} alt="GearUp Logo" />
        <nav className="premium-nav">
          <Link to="/" className="nav-link">Home</Link>
          {token && <Link to="/bookings" className="nav-link">Bookings</Link>}
          {token && <Link to="/contactus" className="nav-link">Contact</Link>}
          <Link to="/servicepage" className="nav-link">Services</Link>
          <Link to="/offerpage" className="nav-link">Offers</Link>
          {token && <Link to="/store" className="nav-link">Store</Link>}
          {token ? (
            <>
              <button className="notification-icon-btn" onClick={toggleModal}>
                <IoNotificationsSharp size={20} />
                {notification.some(n => !n.read) && <span className="notification-dot" />}
              </button>
              <Button variant="danger" size="sm" onClick={handleLogout}>
                LOGOUT
              </Button>
            </>
          ) : (
            <Button variant="primary" size="sm" onClick={handleSignup}>
              SIGN UP
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default PremiumNavbar;