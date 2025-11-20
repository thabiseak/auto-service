import { useNavigate } from "react-router-dom";
import { UserCircle, Wrench } from "lucide-react";
import logo from "../assets/photos/logo.png";
import employeeImage from "../assets/photos/Esignup.png";
import customerImage from "../assets/photos/Csignup.png";
import { Card, Button } from "../components/ui";
import "./SignupOptionNew.css";

function SignupOptionNew() {
  const navigate = useNavigate();

  const handleMechanicClick = () => {
    navigate("/esignup");
  };

  const handleCustomerClick = () => {
    navigate("/csignup");
  };

  return (
    <div className="signup-option-page-premium">
      <div className="signup-option-gradient-bg" />
      
      <div className="signup-option-container">
        {/* Logo Section */}
        <div className="signup-option-header">
          <img src={logo} alt="GearUp Logo" className="signup-option-logo" />
          <h1 className="signup-option-title">Choose Your Account Type</h1>
          <p className="signup-option-subtitle">
            Select the type of account you want to create
          </p>
        </div>

        {/* Account Type Cards */}
        <div className="signup-option-cards">
          {/* Mechanic Card */}
          <Card variant="glass" hoverable className="account-type-card">
            <Card.Body>
              <div className="account-type-icon mechanic-icon">
                <Wrench size={48} />
              </div>
              
              <h2 className="account-type-title">
                <span className="highlight-text">Mechanic</span> Account
              </h2>
              
              <p className="account-type-description">
                Join our team of expert mechanics. Manage work orders, track earnings, 
                and provide quality service to customers.
              </p>

              <div className="account-type-image-container">
                <img 
                  src={employeeImage} 
                  alt="Mechanic" 
                  className="account-type-image"
                />
              </div>

              <div className="account-type-features">
                <div className="feature-item">✓ Work Order Management</div>
                <div className="feature-item">✓ Earnings Tracking</div>
                <div className="feature-item">✓ Customer Communication</div>
              </div>

              <Button 
                variant="primary" 
                size="lg" 
                fullWidth
                onClick={handleMechanicClick}
                leftIcon={<Wrench />}
              >
                Sign Up as Mechanic
              </Button>
            </Card.Body>
          </Card>

          {/* Customer Card */}
          <Card variant="glass" hoverable className="account-type-card">
            <Card.Body>
              <div className="account-type-icon customer-icon">
                <UserCircle size={48} />
              </div>
              
              <h2 className="account-type-title">
                <span className="highlight-text">Customer</span> Account
              </h2>
              
              <p className="account-type-description">
                Book vehicle services easily. Track repairs in real-time and manage 
                all your vehicle maintenance needs.
              </p>

              <div className="account-type-image-container">
                <img 
                  src={customerImage} 
                  alt="Customer" 
                  className="account-type-image"
                />
              </div>

              <div className="account-type-features">
                <div className="feature-item">✓ Easy Booking</div>
                <div className="feature-item">✓ Real-Time Tracking</div>
                <div className="feature-item">✓ Service History</div>
              </div>

              <Button 
                variant="primary" 
                size="lg" 
                fullWidth
                onClick={handleCustomerClick}
                leftIcon={<UserCircle />}
              >
                Sign Up as Customer
              </Button>
            </Card.Body>
          </Card>
        </div>

        {/* Back to Login Link */}
        <div className="back-to-login">
          <p>
            Already have an account?{" "}
            <a href="/login" className="back-to-login-link">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupOptionNew;
