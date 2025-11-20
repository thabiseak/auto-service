import React, { useEffect } from 'react';
import './ServicePageModern.css';
import '../styles/theme.css';
import PremiumNavbar from "../components/PremiumNavbar";
import { Link } from 'react-router-dom';
import { Wrench, Sparkles, Car, Settings, Shield, ArrowRight } from 'lucide-react';

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="service-page-modern">
      <div className="service-bg-elements"></div>
      <PremiumNavbar />

      {/* Hero Section */}
      <div className="service-hero-modern">
        <div className="service-hero-content">
          <div className="service-hero-badge">
            <Sparkles size={16} />
            <span>Premium Auto Care</span>
          </div>
          <h1 className="service-hero-title">
            World-Class <span className="gradient-text">Vehicle Solutions</span>
          </h1>
          <p className="service-hero-description">
            Experience the pinnacle of automotive maintenance. From precision detailing to complex mechanical repairs,
            we treat every vehicle with the care it deserves.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="services-section-modern">
        <div className="services-container-modern">
          <div className="service-categories-grid">

            {/* Periodic Maintenance */}
            <div className="service-category-card">
              <div className="category-header">
                <div className="category-icon">
                  <Wrench className="text-white" size={32} />
                </div>
                <div className="category-title-wrapper">
                  <h3 className="category-title">Periodic Maintenance</h3>
                  <span className="category-badge">Most Popular</span>
                </div>
              </div>
              <p className="category-description">
                Keep your vehicle running smoothly with our comprehensive maintenance packages.
                Expert washing, lubing, and detailing services.
              </p>
              <ul className="services-list">
                <li className="service-item">
                  <span className="service-item-icon">🚿</span> Washing Packages
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🔧</span> Lube Services
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🚗</span> Exterior & Interior Detailing
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🛠️</span> Engine Tune ups
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🪟</span> Windscreen Treatments
                </li>
              </ul>
            </div>

            {/* Nano Coating */}
            <div className="service-category-card">
              <div className="category-header">
                <div className="category-icon">
                  <Sparkles className="text-white" size={32} />
                </div>
                <div className="category-title-wrapper">
                  <h3 className="category-title">Nano Coating</h3>
                  <span className="category-badge">Premium Protection</span>
                </div>
              </div>
              <p className="category-description">
                Protect your car’s paint and undercarriage with our premium nano coating services.
                Durable treatments for a high gloss finish.
              </p>
              <ul className="services-list">
                <li className="service-item">
                  <span className="service-item-icon">📦</span> Full Body Packages
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🔩</span> Undercarriage Degreasing
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🧴</span> Ceramic Treatments
                </li>
              </ul>
            </div>

            {/* Tyre Services */}
            <div className="service-category-card">
              <div className="category-header">
                <div className="category-icon">
                  <Car className="text-white" size={32} />
                </div>
                <div className="category-title-wrapper">
                  <h3 className="category-title">Tyre Services</h3>
                </div>
              </div>
              <p className="category-description">
                Full range of tyre services to keep you safe on the road.
                From battery checks to waxing and tyre replacements.
              </p>
              <ul className="services-list">
                <li className="service-item">
                  <span className="service-item-icon">🔋</span> Battery Services
                </li>
                <li className="service-item">
                  <span className="service-item-icon">✨</span> Wheel Balancing
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🚙</span> Tyre Replacements
                </li>
              </ul>
            </div>

            {/* Mechanical Repair */}
            <div className="service-category-card">
              <div className="category-header">
                <div className="category-icon">
                  <Settings className="text-white" size={32} />
                </div>
                <div className="category-title-wrapper">
                  <h3 className="category-title">Mechanical Repair</h3>
                </div>
              </div>
              <p className="category-description">
                Experienced technicians equipped to handle all mechanical repairs,
                including spare parts replacements and inspections.
              </p>
              <ul className="services-list">
                <li className="service-item">
                  <span className="service-item-icon">🔧</span> Spare Parts Replacements
                </li>
                <li className="service-item">
                  <span className="service-item-icon">📑</span> Inspection Reports
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🔋</span> Hybrid Services
                </li>
              </ul>
            </div>

            {/* Collision Repairs */}
            <div className="service-category-card">
              <div className="category-header">
                <div className="category-icon">
                  <Shield className="text-white" size={32} />
                </div>
                <div className="category-title-wrapper">
                  <h3 className="category-title">Collision Repairs</h3>
                </div>
              </div>
              <p className="category-description">
                Comprehensive collision repair services, including insurance claims,
                wheel alignment, and full paint jobs.
              </p>
              <ul className="services-list">
                <li className="service-item">
                  <span className="service-item-icon">📋</span> Insurance Claims
                </li>
                <li className="service-item">
                  <span className="service-item-icon">📐</span> Wheel Alignment
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🎨</span> Full Paints
                </li>
                <li className="service-item">
                  <span className="service-item-icon">🧰</span> Part Replacements
                </li>
              </ul>
            </div>

          </div>

          {/* CTA Section */}
          <div className="service-cta-section">
            <div className="service-cta-content">
              <h2 className="service-cta-title">Ready to Give Your Car the Best?</h2>
              <p className="service-cta-description">
                Book a service today and experience the GearUp difference.
                Professional care for your premium vehicle.
              </p>
              <div className="service-cta-buttons">
                <Link to="/bookservice" className="cta-btn-primary">
                  Book Now <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="cta-btn-secondary">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
