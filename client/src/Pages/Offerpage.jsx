import "./HomePageNew.css";
import './Offerpage.css';
import './OfferpageModern.css';
import '../styles/theme.css';
import { Clock, Settings, Shield, Car, Tag, ArrowRight, CheckCircle } from 'lucide-react';
import PremiumNavbar from '../components/PremiumNavbar';
import { Link } from 'react-router-dom';

const OffersPage = () => {
  const offers = [
    {
      title: "Complete Car Service",
      description: "Comprehensive service package including oil change, filter replacement, and full inspection",
      discount: "25% OFF",
      validity: "Valid till Dec 2024",
      icon: Settings,
      features: ["Free pickup & drop", "Genuine parts", "90 days warranty"],
      color: "#4F46E5" // Indigo
    },
    {
      title: "Periodic Maintenance",
      description: "Regular maintenance service to keep your vehicle in top condition",
      discount: "20% OFF",
      validity: "Valid till Nov 2024",
      icon: Car,
      features: ["Multi-point inspection", "Free car wash", "Service reminder"],
      color: "#2563EB" // Blue
    },
    {
      title: "AC Service Special",
      description: "Complete AC system check and service with gas refill",
      discount: "30% OFF",
      validity: "Valid till Oct 2024",
      icon: Settings,
      features: ["Gas leak check", "Filter cleaning", "Performance test"],
      color: "#7C3AED" // Purple
    },
    {
      title: "Engine Protection",
      description: "Advanced engine diagnosis and protection package",
      discount: "15% OFF",
      validity: "Valid till Sep 2024",
      icon: Shield,
      features: ["Engine scanning", "Oil treatment", "Performance boost"],
      color: "#DC2626" // Red
    }
  ];

  return (
    <div className="offers-page-modern">
      <PremiumNavbar/>
      
      {/* Background Elements */}
      <div className="offers-bg-elements">
        <div className="offers-gradient-orb offers-orb-1"></div>
        <div className="offers-gradient-orb offers-orb-2"></div>
      </div>
      
      {/* Hero Section */}
      <section className="offers-hero-modern">
        <div className="offers-hero-content">
          <div className="offers-hero-badge">
            <Tag size={16} />
            Limited Time Deals
          </div>
          <h1 className="offers-hero-title">
            Exclusive <span className="gradient-text">Service Offers</span>
          </h1>
          <p className="offers-hero-description">
            Save big on professional vehicle services with our special discount packages. 
            Premium quality at unbeatable prices!
          </p>
        </div>
      </section>
      
      {/* Offers Grid */}
      <section className="offers-section-modern">
        <div className="offers-container-modern">
          <div className="offers-grid-modern">
            {offers.map((offer, index) => (
              <div key={index} className="offer-card-modern">
                <span className="discount-badge-modern">
                  {offer.discount}
                </span>
                
                <div className="offer-card-header-modern">
                  <div className="offer-icon-wrapper">
                    <offer.icon />
                  </div>
                </div>
                
                <h3 className="offer-card-title-modern">{offer.title}</h3>
                <p className="offer-card-description-modern">{offer.description}</p>
                
                <div className="offer-features-list-modern">
                  {offer.features.map((feature, idx) => (
                    <div key={idx} className="offer-feature-item-modern">
                      <span className="offer-feature-dot"></span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="offer-validity-modern">
                  <Clock size={16} />
                  <span>{offer.validity}</span>
                </div>
                
                <Link to="/ebservice" className="offer-cta-button">
                  Book Now
                  <ArrowRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default OffersPage;