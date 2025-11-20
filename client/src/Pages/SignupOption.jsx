import { useEffect } from 'react';
import './SignupOptionModern.css';
import logo2 from '../assets/photos/logo.png';
import { useNavigate } from 'react-router-dom';
import { Users, Wrench, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

function SignupOption() {
  const navigate = useNavigate();

  return (
    <div className="signup-option-page-premium">
      <div className="signup-option-gradient-bg" />

      <div className="signup-option-content">
        {/* Header Section */}
        <div className="signup-option-header">
          <img src={logo2} alt="GearUp Logo" className="signup-option-logo" />
          <h1 className="signup-option-title">
            Join <span className="title-highlight">GearUp</span> Today
          </h1>
          <p className="signup-option-subtitle">
            Choose the account type that best fits your needs and get started in seconds.
          </p>
        </div>

        <div className="signup-cards-container">
          {/* Mechanic Card */}
          <div className="signup-option-card mechanic-card" onClick={() => navigate('/esignup')}>
            <div className="card-icon-wrapper">
              <Wrench size={40} strokeWidth={2} />
            </div>
            <h2 className="card-title">Mechanic</h2>
            <p className="card-description">
              Join our network of skilled professionals. Manage appointments, track earnings, and grow your business.
            </p>
            <div className="card-features-list">
              <div className="card-feature">
                <CheckCircle2 size={16} className="text-blue-500" />
                <span>Manage Appointments</span>
              </div>
              <div className="card-feature">
                <CheckCircle2 size={16} className="text-blue-500" />
                <span>Track Earnings</span>
              </div>
              <div className="card-feature">
                <CheckCircle2 size={16} className="text-blue-500" />
                <span>Build Reputation</span>
              </div>
            </div>
            <button className="card-action-btn">
              <span>Join as Mechanic</span>
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Customer Card */}
          <div className="signup-option-card customer-card" onClick={() => navigate('/csignup')}>
            <div className="card-icon-wrapper">
              <Users size={40} strokeWidth={2} />
            </div>
            <h2 className="card-title">Customer</h2>
            <p className="card-description">
              Get expert vehicle service at your convenience. Book appointments, track repairs, and pay securely.
            </p>
            <div className="card-features-list">
              <div className="card-feature">
                <CheckCircle2 size={16} className="text-purple-500" />
                <span>Easy Booking</span>
              </div>
              <div className="card-feature">
                <CheckCircle2 size={16} className="text-purple-500" />
                <span>Real-time Updates</span>
              </div>
              <div className="card-feature">
                <CheckCircle2 size={16} className="text-purple-500" />
                <span>Secure Payments</span>
              </div>
            </div>
            <button className="card-action-btn">
              <span>Join as Customer</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupOption;