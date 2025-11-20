import { useEffect, useState } from "react";
import { FileText, ArrowUp, Zap, Clock, Shield, Award, TrendingUp, Users } from "lucide-react";
import "./HomePageNew.css";
import "./HomePageNewModern.css";
import Logo from "../assets/photos/logo.png";
import ImageA from "../assets/photos/A.png";
import ImageB from "../assets/photos/B.png";
import ImageD from "../assets/photos/D.png";
import ImageE from "../assets/photos/E.png";
import ImageF from "../assets/photos/F.png";
import ImageG from "../assets/photos/G.png";
import facebook_icon from "../assets/icons/facebook_icon.png";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { IoNotificationsSharp } from "react-icons/io5";
import Address from "../assets/icons/Address.png";
import RingerVolume from "../assets/icons/RingerVolume.png";
import google_icon from "../assets/icons/google_icon.png";
import x from "../assets/icons/x.png";
import insta from "../assets/icons/insta.png";
import Swal from "sweetalert2";
import UserModal from "../components/UserModal";
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { Button, Card, Badge } from "../components/ui";
import ChatButton from "../components/ChatButton";
import ChatModal from "../components/ChatModal";

const HomePage = () => {
  const { user, setUser, fetchUser } = useAuth();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [notification, setNotification] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    message: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [bookingDetails, setBookingDetails] = useState();
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleButtonClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for scroll reveal animation
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -80px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // First reveal the container
          entry.target.classList.add('container-reveal');
          
          // Then reveal cards one by one
          const cards = entry.target.querySelectorAll('.feature-item-illustrated');
          cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('feature-reveal');
            }, 400 + (index * 150)); // Start after container animation (400ms) + stagger delay
          });
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observe the features container
    const featuresContainer = document.querySelector('.features-list-illustrated');
    if (featuresContainer) {
      observer.observe(featuresContainer);
    }

    // Cleanup
    return () => {
      if (featuresContainer) {
        observer.unobserve(featuresContainer);
      }
    };
  }, []);

  useEffect(() => {
    if (user == null) {
      fetchUser();
    }

    const getNotifications = async () => {
      if (user) {
        const response = await fetch(
          `http://localhost:3000/api/notification/getNotification/${user._id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        const result = await response.json();
        setNotification(result.data.reverse());
        if (!response.ok) {
          console.error("Error: " + result.error);
        }
      }
    };

    getNotifications();
  }, [user, fetchUser]);

  const getBookingById = async (bookingId) => {
    setBookingDetails();
    if (user) {
      const response = await fetch(
        `http://localhost:3000/api/booking/${bookingId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      const data = await response.json();
      if (response.ok) {
        setShowBookingModal(true);
        setShowModal(false);
        setBookingDetails(data.data);
      } else {
        console.error("Error: " + data.error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:3000/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    if (response.ok) {
      Swal.fire({
        title: "Noted 😊",
        text: "Thank you for your feedback.",
        icon: "success",
        confirmButtonText: "Awesome",
      });
      setFormData({ name: "", number: "", message: "" });
    } else {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: `Error: ${data.error}`,
        confirmButtonText: "OK",
      });
    }
  };

  const handleSignup = () => navigate("/signupoption");
  const handleLogin = () => navigate("/login");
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
        localStorage.removeItem("token");
        localStorage.removeItem("userRole");
        localStorage.removeItem("userId");
        localStorage.removeItem("userEmail");
        localStorage.clear();
        navigate("/");
        setUser(null);
      }
    });
  };

  const toggleBookingModal = () => setShowBookingModal(!showBookingModal);
  const toggleModal = () => setShowModal(!showModal);

  const handleNotificationClick = (bookingId) => {
    getBookingById(bookingId);
  };

  return (
    <>
      {showBookingModal && (
        <UserModal
          bookingDetails={bookingDetails}
          toggleModal={toggleBookingModal}
          showModal={showBookingModal}
        />
      )}
      <div className="home-page-redesign">
        {/* Premium Header */}
        <header className={`premium-header ${isScrolled ? "scrolled" : ""}`}>
          <div className="header-container">
            <img className="header-logo" src={Logo} alt="GearUp Logo" />
            <nav className="premium-nav">
              <Link to="/" className="nav-link">Home</Link>
              {token && <Link to="/bookings" className="nav-link">Bookings</Link>}
              {token && <Link to="/contact" className="nav-link">Contact</Link>}
              <Link to="/servicepage" className="nav-link">Services</Link>
              <Link to="/offerpage" className="nav-link">Offers</Link>
              {token && <Link to="/store" className="nav-link">Store</Link>}
              
              {token ? (
                <>
                  <button className="notification-icon-btn" onClick={toggleModal}>
                    <IoNotificationsSharp size={20} />
                    {notification.some(n => !n.read) && <span className="notification-dot" />}
                  </button>
                  {showModal && (
                    <div className="notification-dropdown">
                      <button className="close-notification" onClick={toggleModal}>&times;</button>
                      {notification.map((note, index) => (
                        <button
                          key={index}
                          onClick={() => handleNotificationClick(note.bookingId)}
                          className="notification-item"
                        >
                          <h5>{note.topic}</h5>
                          <p>{note.message}</p>
                        </button>
                      ))}
                    </div>
                  )}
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
  
        {/* Hero Section - Premium Modern Design */}
        <section className="hero-modern">
          <div className="hero-bg-elements">
            <div className="gradient-orb orb-1"></div>
            <div className="gradient-orb orb-2"></div>
            <div className="grid-pattern"></div>
          </div>
          
          <div className="hero-wrapper">
            {/* Left Content */}
            <div className="hero-left">
              <Badge variant="info" className="hero-badge-modern">
                <Zap size={14} />
                AI-Powered Service Management
              </Badge>
              
              <h1 className="hero-headline">
                Smart Vehicle Service
                <span className="headline-gradient"> Automation</span>
              </h1>
              
              <p className="hero-description">
                Manage appointments, track service progress, automate workflows, and optimize 
                your entire service center — all in one intelligent platform.
              </p>
              
              <div className="hero-cta-group">
                {token ? (
                  <>
                    <Button 
                      variant="primary" 
                      size="lg" 
                      className="cta-primary"
                      onClick={() => navigate('/ebservice')}
                    >
                      Book Service Now
                      <ArrowUp size={18} className="rotate-45" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="cta-secondary"
                      onClick={() => navigate('/servicepage')}
                    >
                      Explore Services
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="primary" 
                      size="lg" 
                      className="cta-primary"
                      onClick={handleSignup}
                    >
                      Get Started
                      <ArrowUp size={18} className="rotate-45" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="cta-secondary"
                      onClick={handleLogin}
                    >
                      Login
                    </Button>
                  </>
                )}
              </div>
              
              {/* Trust Indicators */}
              <div className="hero-trust-bar">
                <div className="trust-item">
                  <Users size={16} />
                  <span>10K+ Customers</span>
                </div>
                <div className="trust-item">
                  <Shield size={16} />
                  <span>Secure & Reliable</span>
                </div>
                <div className="trust-item">
                  <Award size={16} />
                  <span>98% Satisfaction</span>
                </div>
              </div>
            </div>
            
            {/* Right Illustration */}
            <div className="hero-right">
              <div className="hero-visual">
                <div className="visual-card card-1">
                  <div className="card-icon">
                    <Clock size={24} />
                  </div>
                  <div className="card-content">
                    <div className="card-label">Avg. Service Time</div>
                    <div className="card-value">2.5 hrs</div>
                  </div>
                  <div className="card-trend positive">
                    <TrendingUp size={14} />
                    <span>15%</span>
                  </div>
                </div>
                
                <div className="visual-card card-2">
                  <div className="card-icon">
                    <Zap size={24} />
                  </div>
                  <div className="card-content">
                    <div className="card-label">Active Services</div>
                    <div className="card-value">247</div>
                  </div>
                  <div className="progress-ring">
                    <svg viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgba(59, 130, 246, 0.2)"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="rgb(59, 130, 246)"
                        strokeWidth="3"
                        strokeDasharray="75, 100"
                      />
                    </svg>
                  </div>
                </div>
                
                <div className="visual-card card-3">
                  <div className="card-icon">
                    <Award size={24} />
                  </div>
                  <div className="card-content">
                    <div className="card-label">Customer Rating</div>
                    <div className="card-value">4.9/5.0</div>
                  </div>
                  <div className="star-rating">
                    {'★★★★★'.split('').map((star, i) => (
                      <span key={i} className="star">{star}</span>
                    ))}
                  </div>
                </div>
                
                {/* Central Dashboard Preview */}
                <div className="dashboard-preview">
                  <div className="preview-header">
                    <div className="preview-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    <div className="preview-title">Service Dashboard</div>
                  </div>
                  <div className="preview-content">
                    <div className="preview-chart">
                      <div className="chart-bar" style={{height: '60%'}}></div>
                      <div className="chart-bar" style={{height: '80%'}}></div>
                      <div className="chart-bar" style={{height: '45%'}}></div>
                      <div className="chart-bar" style={{height: '90%'}}></div>
                      <div className="chart-bar" style={{height: '70%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* What We Do Section - Premium Redesign */}
        <section className="what-we-do-modern">
          <div className="section-container">
            <div className="section-header-center">
              <Badge variant="secondary" className="section-badge">
                Features
              </Badge>
              <h2 className="section-title-large">
                What we do?
              </h2>
              <p className="section-subtitle">
                Streamlining vehicle service operations with smart solutions for efficiency and ease.
              </p>
            </div>
            
            <div className="features-list-illustrated">
              {/* Feature 1 */}
              <div className="feature-item-illustrated">
                <div className="feature-number">01.</div>
                <div className="feature-content-illustrated">
                  <h3 className="feature-title-illustrated">Online Appointment Scheduling</h3>
                  <p className="feature-text-illustrated">
                    Let customers book services 24/7 with real-time availability and instant confirmations.
                  </p>
                </div>
                <div className="feature-illustration">
                  <div className="illustration-wrapper blue-theme">
                    <Clock size={56} strokeWidth={1.5} />
                    <div className="illustration-decoration deco-1"></div>
                    <div className="illustration-decoration deco-2"></div>
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="feature-item-illustrated reverse">
                <div className="feature-number">02.</div>
                <div className="feature-content-illustrated">
                  <h3 className="feature-title-illustrated">Automated Service Reminders</h3>
                  <p className="feature-text-illustrated">
                    Smart notifications keep customers informed about maintenance schedules and upcoming services.
                  </p>
                </div>
                <div className="feature-illustration">
                  <div className="illustration-wrapper purple-theme">
                    <IoNotificationsSharp size={56} />
                    <div className="illustration-decoration deco-3"></div>
                    <div className="illustration-decoration deco-4"></div>
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="feature-item-illustrated">
                <div className="feature-number">03.</div>
                <div className="feature-content-illustrated">
                  <h3 className="feature-title-illustrated">Real-Time Service Tracking</h3>
                  <p className="feature-text-illustrated">
                    Live updates on service progress with detailed status tracking and estimated completion times.
                  </p>
                </div>
                <div className="feature-illustration">
                  <div className="illustration-wrapper green-theme">
                    <TrendingUp size={56} strokeWidth={1.5} />
                    <div className="illustration-decoration deco-5"></div>
                    <div className="illustration-decoration deco-6"></div>
                  </div>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="feature-item-illustrated reverse">
                <div className="feature-number">04.</div>
                <div className="feature-content-illustrated">
                  <h3 className="feature-title-illustrated">Digital Payments & Invoicing</h3>
                  <p className="feature-text-illustrated">
                    Seamless payment processing with automated invoice generation and multiple payment options.
                  </p>
                </div>
                <div className="feature-illustration">
                  <div className="illustration-wrapper orange-theme">
                    <FileText size={56} strokeWidth={1.5} />
                    <div className="illustration-decoration deco-7"></div>
                    <div className="illustration-decoration deco-8"></div>
                  </div>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="feature-item-illustrated">
                <div className="feature-number">05.</div>
                <div className="feature-content-illustrated">
                  <h3 className="feature-title-illustrated">Inventory & Parts Management</h3>
                  <p className="feature-text-illustrated">
                    Track parts, manage stock levels, and automate reordering with intelligent inventory systems.
                  </p>
                </div>
                <div className="feature-illustration">
                  <div className="illustration-wrapper cyan-theme">
                    <Shield size={56} strokeWidth={1.5} />
                    <div className="illustration-decoration deco-9"></div>
                    <div className="illustration-decoration deco-10"></div>
                  </div>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="feature-item-illustrated reverse">
                <div className="feature-number">06.</div>
                <div className="feature-content-illustrated">
                  <h3 className="feature-title-illustrated">Technician Assignment System</h3>
                  <p className="feature-text-illustrated">
                    Smart assignment algorithm matches the right technician to each job based on expertise and availability.
                  </p>
                </div>
                <div className="feature-illustration">
                  <div className="illustration-wrapper pink-theme">
                    <Users size={56} strokeWidth={1.5} />
                    <div className="illustration-decoration deco-11"></div>
                    <div className="illustration-decoration deco-12"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  
        {/* Features Section - World Class Premium Design */}
        <section className="why-choose-premium">
          <div className="why-choose-bg">
            <div className="gradient-sphere sphere-1"></div>
            <div className="gradient-sphere sphere-2"></div>
            <div className="gradient-sphere sphere-3"></div>
          </div>
          
          <div className="section-container">
            <div className="why-choose-header">
              <Badge variant="info" className="section-badge-animated">
                <Award size={14} />
                Why Choose Us
              </Badge>
              <h2 className="why-choose-title">
                Why Choose <span className="gradient-text">GearUp</span>?
              </h2>
              <p className="why-choose-subtitle">
                Experience the future of vehicle service management
              </p>
            </div>
            
            <div className="premium-features-grid">
              <div className="premium-feature-card card-delay-1">
                <div className="feature-card-glow glow-blue"></div>
                <div className="feature-card-inner">
                  <div className="feature-icon-premium icon-blue">
                    <Zap size={32} strokeWidth={2} />
                    <div className="icon-pulse pulse-blue"></div>
                  </div>
                  <h3 className="premium-feature-title">Lightning Fast</h3>
                  <p className="premium-feature-description">
                    Quick appointment booking and real-time service tracking with instant confirmations
                  </p>
                  <div className="feature-stats">
                    <div className="stat-item">
                      <span className="stat-value">2.5s</span>
                      <span className="stat-label">Avg. Booking Time</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="premium-feature-card card-delay-2">
                <div className="feature-card-glow glow-purple"></div>
                <div className="feature-card-inner">
                  <div className="feature-icon-premium icon-purple">
                    <Shield size={32} strokeWidth={2} />
                    <div className="icon-pulse pulse-purple"></div>
                  </div>
                  <h3 className="premium-feature-title">Secure & Reliable</h3>
                  <p className="premium-feature-description">
                    Your data protected with enterprise-grade security and encrypted storage
                  </p>
                  <div className="feature-stats">
                    <div className="stat-item">
                      <span className="stat-value">99.9%</span>
                      <span className="stat-label">Uptime Guarantee</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="premium-feature-card card-delay-3">
                <div className="feature-card-glow glow-green"></div>
                <div className="feature-card-inner">
                  <div className="feature-icon-premium icon-green">
                    <Clock size={32} strokeWidth={2} />
                    <div className="icon-pulse pulse-green"></div>
                  </div>
                  <h3 className="premium-feature-title">24/7 Support</h3>
                  <p className="premium-feature-description">
                    Round-the-clock assistance for all your needs with dedicated support team
                  </p>
                  <div className="feature-stats">
                    <div className="stat-item">
                      <span className="stat-value">&lt;5min</span>
                      <span className="stat-label">Response Time</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Section - World Class Premium */}
        <section className="our-story-premium">
          <div className="story-bg-gradient"></div>
          <div className="section-container">
            <div className="story-header">
              <Badge variant="secondary" className="story-badge">
                <Award size={14} />
                Our Journey
              </Badge>
              <h2 className="story-title">
                Our <span className="gradient-text">Story</span>
              </h2>
            </div>
            
            <div className="story-content-wrapper">
              <div className="story-main-content">
                <div className="story-text-block">
                  <p className="story-lead">
                    Established in 2010, our vehicle service center began as a small family-owned garage 
                    with a passion for quality and customer care.
                  </p>
                  <p className="story-paragraph">
                    Over the years, we have grown into a trusted name in vehicle maintenance and repair 
                    through dedicated customer relationships. Our journey has always been driven by innovation, 
                    ensuring we offer the latest technology and services to keep vehicles running smoothly.
                  </p>
                  <p className="story-paragraph">
                    Today, we combine traditional craftsmanship with cutting-edge technology to deliver 
                    exceptional service experiences that exceed expectations.
                  </p>
                </div>
                
                <div className="story-stats-grid">
                  <div className="story-stat-card">
                    <div className="stat-icon-wrapper icon-blue">
                      <Users size={24} />
                    </div>
                    <div className="stat-number">10,000+</div>
                    <div className="stat-description">Happy Customers</div>
                  </div>
                  
                  <div className="story-stat-card">
                    <div className="stat-icon-wrapper icon-purple">
                      <Award size={24} />
                    </div>
                    <div className="stat-number">15+</div>
                    <div className="stat-description">Years Experience</div>
                  </div>
                  
                  <div className="story-stat-card">
                    <div className="stat-icon-wrapper icon-green">
                      <Shield size={24} />
                    </div>
                    <div className="stat-number">98%</div>
                    <div className="stat-description">Satisfaction Rate</div>
                  </div>
                  
                  <div className="story-stat-card">
                    <div className="stat-icon-wrapper icon-orange">
                      <TrendingUp size={24} />
                    </div>
                    <div className="stat-number">50+</div>
                    <div className="stat-description">Expert Technicians</div>
                  </div>
                </div>
              </div>
              
              <div className="story-timeline">
                <div className="timeline-line"></div>
                
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-year">2010</div>
                    <div className="timeline-title">The Beginning</div>
                    <div className="timeline-description">Started as a family garage</div>
                  </div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-year">2015</div>
                    <div className="timeline-title">Rapid Growth</div>
                    <div className="timeline-description">Expanded to 3 locations</div>
                  </div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-year">2020</div>
                    <div className="timeline-title">Digital Innovation</div>
                    <div className="timeline-description">Launched online platform</div>
                  </div>
                </div>
                
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-year">2025</div>
                    <div className="timeline-title">Industry Leader</div>
                    <div className="timeline-description">AI-powered service automation</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Services Section - World Class Premium */}
        <section className="our-services-premium">
          <div className="services-bg-elements">
            <div className="service-gradient-orb orb-left"></div>
            <div className="service-gradient-orb orb-right"></div>
          </div>
          
          <div className="section-container">
            <div className="services-header">
              <Badge variant="info" className="services-badge">
                <Zap size={14} />
                What We Offer
              </Badge>
              <h2 className="services-title">
                Our <span className="gradient-text">Services</span>
              </h2>
              <p className="services-subtitle">
                Comprehensive solutions for every aspect of your vehicle service center
              </p>
            </div>
            
            <div className="services-cards-grid">
              <div className="service-card-premium admin-card">
                <div className="service-card-glow"></div>
                <div className="service-image-wrapper">
                  <img src={ImageD} alt="Admin" className="service-image-premium" />
                  <div className="image-overlay"></div>
                </div>
                <div className="service-card-content">
                  <div className="service-icon-badge badge-blue">
                    <Shield size={20} />
                  </div>
                  <h3 className="service-card-title">Admin Dashboard</h3>
                  <p className="service-card-description">
                    Comprehensive control center for efficient task management, real-time monitoring, 
                    analytics, and seamless team communication.
                  </p>
                  <div className="service-features-list">
                    <div className="feature-pill">Task Management</div>
                    <div className="feature-pill">Analytics</div>
                    <div className="feature-pill">Team Control</div>
                  </div>
                  <button className="service-learn-more">
                    Learn More
                    <ArrowUp size={16} className="arrow-icon" />
                  </button>
                </div>
              </div>

              <div className="service-card-premium customer-card">
                <div className="service-card-glow"></div>
                <div className="service-image-wrapper">
                  <img src={ImageE} alt="Customer" className="service-image-premium" />
                  <div className="image-overlay"></div>
                </div>
                <div className="service-card-content">
                  <div className="service-icon-badge badge-purple">
                    <Users size={20} />
                  </div>
                  <h3 className="service-card-title">Customer Portal</h3>
                  <p className="service-card-description">
                    Effortless vehicle service management with instant online booking, live tracking, 
                    automated notifications, and digital invoicing.
                  </p>
                  <div className="service-features-list">
                    <div className="feature-pill">Online Booking</div>
                    <div className="feature-pill">Live Tracking</div>
                    <div className="feature-pill">Notifications</div>
                  </div>
                  <button className="service-learn-more">
                    Learn More
                    <ArrowUp size={16} className="arrow-icon" />
                  </button>
                </div>
              </div>

              <div className="service-card-premium mechanic-card">
                <div className="service-card-glow"></div>
                <div className="service-image-wrapper">
                  <img src={ImageF} alt="Mechanic" className="service-image-premium" />
                  <div className="image-overlay"></div>
                </div>
                <div className="service-card-content">
                  <div className="service-icon-badge badge-green">
                    <Zap size={20} />
                  </div>
                  <h3 className="service-card-title">Mechanic Workspace</h3>
                  <p className="service-card-description">
                    Professional toolkit for precision repairs with job assignment, progress tracking, 
                    parts management, and client updates.
                  </p>
                  <div className="service-features-list">
                    <div className="feature-pill">Job Assignment</div>
                    <div className="feature-pill">Progress Updates</div>
                    <div className="feature-pill">Parts Inventory</div>
                  </div>
                  <button className="service-learn-more">
                    Learn More
                    <ArrowUp size={16} className="arrow-icon" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Need Help Section - World Class Premium */}
        <section className="need-help-premium">
          <div className="help-bg-elements">
            <div className="help-gradient-sphere sphere-left"></div>
            <div className="help-gradient-sphere sphere-right"></div>
          </div>
          
          <div className="section-container">
            <div className="help-header">
              <Badge variant="success" className="help-badge">
                <Clock size={14} />
                Get In Touch
              </Badge>
              <h2 className="help-title">
                Need <span className="gradient-text">Help?</span>
              </h2>
              <p className="help-subtitle">
                We're here to provide expert assistance every step of the way
              </p>
            </div>

            <div className="help-content-wrapper">
              {/* Contact Information Card */}
              <div className="contact-card-premium">
                <div className="contact-card-glow"></div>
                <div className="contact-card-inner">
                  <div className="contact-image-wrapper">
                    <img src={ImageG} alt="Help" className="help-image-modern" />
                    <div className="image-gradient-overlay"></div>
                  </div>
                  
                  <div className="hours-section">
                    <div className="hours-badge-modern">
                      <Clock size={18} />
                      <span>Opening Hours</span>
                    </div>
                    <div className="hours-grid">
                      <div className="hours-item">
                        <span className="day-label">Monday - Friday</span>
                        <span className="time-value">7 AM - 6 PM</span>
                      </div>
                      <div className="hours-item">
                        <span className="day-label">Saturday - Sunday</span>
                        <span className="time-value">7 AM - 6 PM</span>
                      </div>
                    </div>
                  </div>

                  <div className="contact-details-modern">
                    <div className="contact-detail-item">
                      <div className="detail-icon-wrapper icon-blue">
                        <img src={Address} alt="Address" className="detail-icon-img" />
                      </div>
                      <div className="detail-content">
                        <span className="detail-label">Visit Us</span>
                        <span className="detail-value">Kandy road, Colombo - 10</span>
                      </div>
                    </div>
                    
                    <div className="contact-detail-item">
                      <div className="detail-icon-wrapper icon-purple">
                        <img src={RingerVolume} alt="Phone" className="detail-icon-img" />
                      </div>
                      <div className="detail-content">
                        <span className="detail-label">Call Us</span>
                        <span className="detail-value">0778353336 / 0771234567</span>
                      </div>
                    </div>
                  </div>

                  <div className="social-section-modern">
                    <p className="social-label">Follow Us</p>
                    <div className="social-icons-modern">
                      <button className="social-icon-btn">
                        <img src={google_icon} alt="Google" />
                      </button>
                      <button className="social-icon-btn">
                        <img src={facebook_icon} alt="Facebook" />
                      </button>
                      <button className="social-icon-btn">
                        <img src={insta} alt="Instagram" />
                      </button>
                      <button className="social-icon-btn">
                        <img src={x} alt="X" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedback Form Card */}
              <div className="feedback-form-card">
                <div className="form-card-glow"></div>
                <div className="form-card-inner">
                  <div className="form-header-modern">
                    <div className="form-icon-badge">
                      <FileText size={24} />
                    </div>
                    <h3 className="form-title-modern">Send Us Feedback</h3>
                    <p className="form-description">
                      Share your thoughts and help us improve our services
                    </p>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="modern-feedback-form">
                    <div className="form-group-modern">
                      <label className="form-label-modern">Your Name</label>
                      <input
                        className="form-input-modern"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    
                    <div className="form-group-modern">
                      <label className="form-label-modern">Phone Number</label>
                      <input
                        className="form-input-modern"
                        type="tel"
                        value={formData.number}
                        onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        required
                      />
                    </div>
                    
                    <div className="form-group-modern">
                      <label className="form-label-modern">Your Message</label>
                      <textarea
                        className="form-textarea-modern"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us what you think..."
                        rows={5}
                        required
                      />
                    </div>
                    
                    <button type="submit" className="form-submit-btn">
                      <span>Submit Feedback</span>
                      <ArrowUp size={18} className="submit-arrow" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Back to Top Button */}
        <button
          className="back-to-top-premium"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
        </button>

        {/* Chat Button */}
        <div>
          <ChatButton onClick={handleButtonClick} />
          <ChatModal isOpen={isModalOpen} onClose={handleCloseModal} />
        </div>

        {/* Footer */}
        <footer className="footer-premium">
          <p>&copy; 2024 GearUp. All Rights Reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default HomePage;
