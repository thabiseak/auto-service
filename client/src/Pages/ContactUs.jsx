import "./ContactUsModern.css";
import { useState } from 'react';
import emailjs from 'emailjs-com';
import Swal from 'sweetalert2';
import PremiumNavbar from '../components/PremiumNavbar';
import { Mail, Phone, MapPin, Send, MessageSquare, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Badge, Button, Card, Input } from '../components/ui';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      'service_h0zoj05',
      'template_as9lgjg',
      formData,
      '8cn6nF-exV4bmJQCU'
    )
    .then((result) => {
      console.log("Email successfully sent:", result.text);
      Swal.fire({
        icon: 'success',
        title: 'Message Sent!',
        text: 'Your message has been sent successfully.',
        confirmButtonColor: '#3b82f6'
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    })
    .catch((error) => {
      console.error("Error sending email:", error.text);
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Failed to send message, please try again later.',
        confirmButtonColor: '#3b82f6'
      });
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: 'NO 139, Wanawasala Road\nColombo - 10, Sri Lanka'
    },
    {
      icon: Mail,
      title: 'Email Us',
      content: 'sales@autocare.lk'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+94 77 123 4567'
    }
  ];

  return (
    <div className="contact-page-modern">
      <PremiumNavbar />
      
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <Badge variant="info" size="lg" className="contact-hero-badge">
            <MessageSquare size={16} />
            Get In Touch
          </Badge>
          <h1 className="contact-hero-title">
            Let's Start a <span className="gradient-text">Conversation</span>
          </h1>
          <p className="contact-hero-subtitle">
            Have questions or need assistance? We're here to help you with all your vehicle service needs.
          </p>
        </div>
      </section>

      {/* Contact Container */}
      <div className="contact-container">
        {/* Contact Info Card */}
        <div className="contact-info-card">
          <h2 className="contact-info-title">Contact Information</h2>
          
          <div className="contact-info-list">
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <div key={index} className="contact-info-item">
                  <div className="contact-info-icon">
                    <IconComponent size={24} />
                  </div>
                  <div className="contact-info-content">
                    <h4>{info.title}</h4>
                    <p style={{ whiteSpace: 'pre-line' }}>{info.content}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map */}
          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.8949781689475!2d79.86124317500097!3d6.927078695991295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2592769e79eeb%3A0x4f4ec7c9f1b60602!2sNO%20139%2C%20Wanawasala%20Rd%2C%20Colombo%2010%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1697012123456!5m2!1sen!2slk"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Social Links */}
          <div className="social-links">
            <div className="social-link">
              <Facebook size={20} />
            </div>
            <div className="social-link">
              <Twitter size={20} />
            </div>
            <div className="social-link">
              <Instagram size={20} />
            </div>
            <div className="social-link">
              <Linkedin size={20} />
            </div>
          </div>
        </div>

        {/* Contact Form Card */}
        <div className="contact-form-card">
          <h2 className="contact-form-title">Send us a Message</h2>
          <p className="contact-form-description">
            Fill out the form below and we'll get back to you as soon as possible.
          </p>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Your Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="form-input"
                placeholder="How can we help you?"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Your Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Tell us more about your needs..."
                required
              />
            </div>

            <button type="submit" className="form-submit-btn">
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
