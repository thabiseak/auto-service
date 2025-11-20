import { useState, useEffect } from "react";
import { 
  Wrench, 
  Sparkles, 
  CircleDot, 
  Hammer, 
  ShieldCheck,
  Home,
  BookOpen,
  ClipboardList,
  Store,
  Mail,
  Calendar,
  ArrowRight,
  CheckCircle,
  Droplet,
  Zap,
  Wind,
  Settings,
  Gauge,
  Battery,
  Flame,
  Shield,
  Eye,
  Star,
  TrendingUp,
  Clock,
  Award
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import Sidebar from "../components/layout/Sidebar";
import PremiumNavbar from "../components/PremiumNavbar";
import { Card, Button, Badge } from "../components/ui";
import "./ServicePageNew.css";

const ServicePageNew = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    const elements = document.querySelectorAll('.service-section, .cta-section, .service-header');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);


  const navbarContent = (
    <PremiumNavbar />
  );

  const services = [
    {
      id: 1,
      icon: Settings,
      title: "Periodic Maintenance",
      description: "Keep your vehicle running smoothly with our comprehensive periodic maintenance services. Regular maintenance prevents costly repairs and extends your vehicle's lifespan.",
      gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
      bgPattern: "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)",
      features: [
        { icon: Droplet, text: "Engine Oil and Filter Change" },
        { icon: CircleDot, text: "Brake Inspection and Service" },
        { icon: Battery, text: "Battery Check and Replacement" },
        { icon: Gauge, text: "Tire Rotation and Balancing" },
        { icon: Droplet, text: "Fluid Level Checks" },
        { icon: Wind, text: "Air Filter Replacement" },
        { icon: Zap, text: "Spark Plug Inspection" },
        { icon: Eye, text: "Comprehensive Vehicle Health Check" }
      ],
      badge: "Popular",
      badgeVariant: "info",
      price: "Starting at Rs. 1999",
      duration: "2-3 hours"
    },
    {
      id: 2,
      icon: Sparkles,
      title: "Nano Coating",
      description: "Protect your vehicle's exterior with advanced nano-ceramic coating technology. Our professional coating provides long-lasting shine and protection against environmental damage.",
      gradient: "linear-gradient(135deg, #a855f7, #9333ea)",
      bgPattern: "radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)",
      features: [
        { icon: Shield, text: "9H Ceramic Coating Application" },
        { icon: ShieldCheck, text: "Paint Protection Film" },
        { icon: Droplet, text: "Hydrophobic Glass Coating" },
        { icon: Sparkles, text: "Interior Nano Protection" },
        { icon: Eye, text: "UV Protection Layer" },
        { icon: Shield, text: "Scratch Resistance" },
        { icon: Star, text: "Easy Maintenance" },
        { icon: CheckCircle, text: "5-Year Warranty" }
      ],
      badge: "Premium",
      badgeVariant: "secondary",
      price: "Starting at Rs. 7999",
      duration: "Full day"
    },
    {
      id: 3,
      icon: CircleDot,
      title: "Tyre Services",
      description: "Complete tire solutions for optimal safety and performance. From routine rotation to emergency replacement, we've got you covered with premium tire services.",
      gradient: "linear-gradient(135deg, #06b6d4, #0891b2)",
      bgPattern: "radial-gradient(circle at 50% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)",
      features: [
        { icon: CircleDot, text: "Tire Rotation and Balancing" },
        { icon: Gauge, text: "Wheel Alignment" },
        { icon: Eye, text: "Tire Pressure Monitoring" },
        { icon: Wrench, text: "Puncture Repair" },
        { icon: Star, text: "New Tire Installation" },
        { icon: CheckCircle, text: "Tire Inspection" },
        { icon: ShieldCheck, text: "Run-flat Tire Service" },
        { icon: Wind, text: "Nitrogen Filling" }
      ],
      badge: "Essential",
      badgeVariant: "accent",
      price: "Starting at Rs. 1499",
      duration: "1-2 hours"
    },
    {
      id: 4,
      icon: Hammer,
      title: "Mechanical Repair",
      description: "Expert diagnosis and repair of all mechanical issues. Our certified technicians use advanced diagnostic tools to identify and fix problems efficiently.",
      gradient: "linear-gradient(135deg, #10b981, #059669)",
      bgPattern: "radial-gradient(circle at 30% 70%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)",
      features: [
        { icon: Settings, text: "Engine Diagnostics and Repair" },
        { icon: Gauge, text: "Transmission Service" },
        { icon: Wrench, text: "Suspension and Steering" },
        { icon: Wind, text: "Exhaust System Repair" },
        { icon: Droplet, text: "Cooling System Service" },
        { icon: Zap, text: "Electrical System Repair" },
        { icon: Flame, text: "AC Service and Repair" },
        { icon: TrendingUp, text: "Performance Tuning" }
      ],
      badge: "Expert",
      badgeVariant: "success",
      price: "Custom Quote",
      duration: "Varies"
    },
    {
      id: 5,
      icon: ShieldCheck,
      title: "Collision Repairs",
      description: "Professional collision repair and restoration services. We restore your vehicle to pre-accident condition using OEM parts and certified repair techniques.",
      gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
      bgPattern: "radial-gradient(circle at 70% 30%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)",
      features: [
        { icon: Hammer, text: "Dent and Scratch Removal" },
        { icon: Shield, text: "Bumper Repair and Replacement" },
        { icon: Settings, text: "Frame Straightening" },
        { icon: Sparkles, text: "Paint Matching and Refinishing" },
        { icon: Eye, text: "Glass Replacement" },
        { icon: Wrench, text: "Body Panel Replacement" },
        { icon: CheckCircle, text: "Insurance Claim Assistance" },
        { icon: ShieldCheck, text: "Warranty on All Repairs" }
      ],
      badge: "Certified",
      badgeVariant: "warning",
      price: "Custom Quote",
      duration: "3-7 days"
    }
  ];

  const handleBookService = (serviceTitle) => {
    // Store selected service in localStorage for booking form
    localStorage.setItem("selectedService", serviceTitle);
    window.location.href = "/bookservice";
  };

  return (
    <MainLayout navbar={navbarContent}>
      <div className="home-page-redesign service-page-premium">
        {/* Background Elements */}
        <div className="service-bg-elements">
          <div className="gradient-sphere sphere-blue"></div>
          <div className="gradient-sphere sphere-purple"></div>
          <div className="gradient-sphere sphere-cyan"></div>
        </div>

        <div className="section-container">
        {/* Header Section */}
        <div className="service-header">
          <div className="header-content">
            <Badge variant="info" size="lg" className="header-badge">
              <Award size={16} />
              Professional Services
            </Badge>
            <h1 className="service-page-title">
              Premium Vehicle Care
              <span className="title-gradient"> Services</span>
            </h1>
            <p className="service-page-subtitle">
              Expert technicians, advanced equipment, and quality parts for all your automotive needs
            </p>
            </div>
      </div>
        </div>

        {/* Service Sections */}
        <div className="service-section-container">
          {services.map((service, index) => {
            const ServiceIcon = service.icon;
            return (
              <div key={service.id} className="service-section" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="service-bg-pattern" style={{ background: service.bgPattern }}></div>
                <div className="service-section-content">
                  <div className="service-section-details">
                    <div className="service-header-row">
                      <div
                        className="service-icon-wrapper"
                        style={{ background: service.gradient }}
                      >
                        <ServiceIcon size={32} strokeWidth={2} />
                      </div>
                      <Badge variant={service.badgeVariant} size="lg">
                        {service.badge}
                      </Badge>
                    </div>
                    <h3 className="service-card-title">{service.title}</h3>
                    <p className="service-card-description">
                      {service.description}
                    </p>
                    <div className="service-meta">
                      <div className="meta-item">
                        <Clock size={18} />
                        <span>{service.duration}</span>
                      </div>
                      <div className="meta-item price">
                        <Star size={18} />
                        <span>{service.price}</span>
                      </div>
                    </div>
                    <div className="service-actions">
                      <Button
                        variant="primary"
                        size="lg"
                        className="book-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookService(service.title);
                        }}
                      >
                        <Calendar size={20} />
                        Book This Service
                        <ArrowRight size={20} />
                      </Button>
                    </div>
                  </div>
                  <div className="service-section-features">
                    <div className="service-features">
                      <h4 className="features-title">What's Included:</h4>
                      <ul className="features-list">
                        {service.features.map((feature, index) => {
                          const FeatureIcon = feature.icon;
                          return (
                            <li key={index} className="feature-item" style={{ animationDelay: `${index * 0.05}s` }}>
                              <div className="feature-icon-wrapper">
                                <FeatureIcon
                                  size={18}
                                  className="feature-icon"
                                />
                              </div>
                              <span>{feature.text}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="cta-section">
          <div className="cta-bg-pattern"></div>
          <div className="cta-content">
            <div className="cta-text">
              <h2 className="cta-title">Need Help Choosing a Service?</h2>
              <p className="cta-description">
                Our expert team is here to help you select the right service for your vehicle's needs.
              </p>
            </div>
            <div className="cta-actions">
              <Button variant="primary" size="lg" className="cta-btn" onClick={() => window.location.href = "/contactus"}>
                <Mail size={20} />
                Contact Us
              </Button>
              <Button variant="outline" size="lg" className="cta-btn-outline" onClick={() => window.location.href = "/bookservice"}>
                <Calendar size={20} />
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ServicePageNew;