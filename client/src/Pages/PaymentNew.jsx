import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { 
  CreditCard, 
  Lock, 
  Calendar, 
  ShieldCheck,
  AlertCircle,
  CheckCircle,
  Home,
  BookOpen,
  ClipboardList,
  Wrench,
  Store,
  Mail,
  DollarSign,
  User
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import Sidebar from "../components/layout/Sidebar";
import PremiumNavbar from "../components/PremiumNavbar";
import { Card, Button, Input, Badge, Alert, Loading } from "../components/ui";
import "./PaymentNew.css";

const PaymentNew = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    cardNumber: "",
    cardName: "",
    expirationMonth: "",
    expirationYear: "",
    cvv: "",
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  // Sidebar menu items for customer
  const sidebarItems = [
    { icon: Home, label: "Home", path: "/homepage" },
    { icon: BookOpen, label: "Book Service", path: "/bookservice" },
    { icon: ClipboardList, label: "My Bookings", path: "/bookingdashboard" },
    { icon: Wrench, label: "Services", path: "/servicepage" },
    { icon: Store, label: "Store", path: "/store" },
    { icon: Mail, label: "Contact", path: "/contactus" },
  ];

  const sidebarContent = <Sidebar menuItems={sidebarItems} />;

  const navbarContent = (
    <PremiumNavbar
      breadcrumbs={[
        { label: "Home", path: "/homepage" },
        { label: "My Bookings", path: "/bookingdashboard" },
        { label: "Payment" }
      ]}
    />
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Format card number with spaces
    if (name === "cardNumber") {
      formattedValue = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim()
        .substring(0, 19);
    }

    // Limit CVV to 3-4 digits
    if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").substring(0, 4);
    }

    // Limit month to 2 digits
    if (name === "expirationMonth") {
      formattedValue = value.replace(/\D/g, "").substring(0, 2);
      if (parseInt(formattedValue) > 12) formattedValue = "12";
    }

    // Limit year to 2 digits
    if (name === "expirationYear") {
      formattedValue = value.replace(/\D/g, "").substring(0, 2);
    }

    setFormData({ ...formData, [name]: formattedValue });
    
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Card number validation (should be 16 digits)
    const cardNumberDigits = formData.cardNumber.replace(/\s/g, "");
    if (!cardNumberDigits) {
      newErrors.cardNumber = "Card number is required";
    } else if (cardNumberDigits.length !== 16) {
      newErrors.cardNumber = "Card number must be 16 digits";
    }

    // Card name validation
    if (!formData.cardName.trim()) {
      newErrors.cardName = "Cardholder name is required";
    }

    // Expiration validation
    if (!formData.expirationMonth) {
      newErrors.expirationMonth = "Required";
    } else if (parseInt(formData.expirationMonth) < 1 || parseInt(formData.expirationMonth) > 12) {
      newErrors.expirationMonth = "Invalid month";
    }

    if (!formData.expirationYear) {
      newErrors.expirationYear = "Required";
    }

    // CVV validation
    if (!formData.cvv) {
      newErrors.cvv = "CVV is required";
    } else if (formData.cvv.length < 3) {
      newErrors.cvv = "CVV must be 3-4 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      Swal.fire({
        icon: "error",
        title: "Validation Error",
        text: "Please fill in all required fields correctly.",
        confirmButtonText: "OK",
      });
      return;
    }

    setLoading(true);

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Update booking payment status
      const response = await axios.put(
        `http://localhost:3000/api/updateBooking/${bookingId}`,
        { isPaid: true }
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Payment Successful!",
          text: "Your payment has been processed successfully.",
          confirmButtonText: "View Invoice",
        }).then(() => {
          navigate(`/invoice/${bookingId}`);
        });
      } else {
        throw new Error("Payment update failed");
      }
    } catch (error) {
      console.error("Payment error:", error);
      Swal.fire({
        icon: "error",
        title: "Payment Failed",
        text: "There was an error processing your payment. Please try again.",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    { id: "card", label: "Credit/Debit Card", icon: CreditCard },
    { id: "upi", label: "UPI", icon: DollarSign, badge: "Coming Soon" },
    { id: "netbanking", label: "Net Banking", icon: ShieldCheck, badge: "Coming Soon" },
  ];

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      <div className="payment-premium">
        {/* Header */}
        <div className="payment-header">
          <div className="header-content">
            <Badge variant="primary" size="lg">
              <Lock size={16} />
              Secure Payment
            </Badge>
            <h1 className="payment-title">Payment Details</h1>
            <p className="payment-subtitle">
              Complete your booking with secure payment processing
            </p>
          </div>
        </div>

        <div className="payment-container">
          {/* Payment Form */}
          <div className="payment-form-section">
            <Card variant="elevated">
              <Card.Header>
                <h2 className="section-title">Choose Payment Method</h2>
              </Card.Header>
              <Card.Body>
                {/* Payment Method Selection */}
                <div className="payment-methods">
                  {paymentMethods.map((method) => {
                    const MethodIcon = method.icon;
                    return (
                      <div
                        key={method.id}
                        className={`payment-method-card ${
                          paymentMethod === method.id ? "active" : ""
                        } ${method.badge ? "disabled" : ""}`}
                        onClick={() => !method.badge && setPaymentMethod(method.id)}
                      >
                        <div className="method-icon">
                          <MethodIcon size={24} />
                        </div>
                        <div className="method-info">
                          <span className="method-label">{method.label}</span>
                          {method.badge && (
                            <Badge variant="secondary" size="sm">
                              {method.badge}
                            </Badge>
                          )}
                        </div>
                        {paymentMethod === method.id && !method.badge && (
                          <CheckCircle size={20} className="method-check" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Card Payment Form */}
                {paymentMethod === "card" && (
                  <form onSubmit={handleSubmit} className="card-form">
                    <div className="form-group">
                      <Input
                        label="Card Number"
                        leftIcon={CreditCard}
                        type="text"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        error={errors.cardNumber}
                      />
                    </div>

                    <div className="form-group">
                      <Input
                        label="Cardholder Name"
                        leftIcon={User}
                        type="text"
                        name="cardName"
                        placeholder="John Doe"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        error={errors.cardName}
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group expiration-group">
                        <label className="input-label">
                          <Calendar size={16} />
                          Expiration Date
                        </label>
                        <div className="expiration-inputs">
                          <Input
                            type="text"
                            name="expirationMonth"
                            placeholder="MM"
                            value={formData.expirationMonth}
                            onChange={handleInputChange}
                            error={errors.expirationMonth}
                          />
                          <span className="expiration-separator">/</span>
                          <Input
                            type="text"
                            name="expirationYear"
                            placeholder="YY"
                            value={formData.expirationYear}
                            onChange={handleInputChange}
                            error={errors.expirationYear}
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <Input
                          label="CVV"
                          leftIcon={Lock}
                          type="password"
                          name="cvv"
                          placeholder="123"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          error={errors.cvv}
                        />
                      </div>
                    </div>

                    <div className="form-actions">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        loading={loading}
                      >
                        <Lock size={20} />
                        {loading ? "Processing Payment..." : "Pay Now"}
                      </Button>
                    </div>
                  </form>
                )}
              </Card.Body>
            </Card>
          </div>

          {/* Payment Summary */}
          <div className="payment-summary-section">
            <Card variant="elevated" className="summary-card">
              <Card.Header>
                <h2 className="section-title">Payment Summary</h2>
              </Card.Header>
              <Card.Body>
                <div className="summary-content">
                  <div className="summary-row">
                    <span className="summary-label">Booking ID:</span>
                    <Badge variant="primary">{bookingId || "N/A"}</Badge>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Service Charge:</span>
                    <span className="summary-value">₹1,500.00</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">Tax (18%):</span>
                    <span className="summary-value">₹270.00</span>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row total">
                    <span className="summary-label">Total Amount:</span>
                    <span className="summary-value">₹1,770.00</span>
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Security Badge */}
            <Card variant="glass" className="security-card">
              <Card.Body>
                <div className="security-content">
                  <ShieldCheck size={32} className="security-icon" />
                  <h3 className="security-title">Secure Payment</h3>
                  <p className="security-description">
                    Your payment information is encrypted and secure. We never store your card details.
                  </p>
                  <div className="security-badges">
                    <Badge variant="success">
                      <Lock size={12} />
                      SSL Encrypted
                    </Badge>
                    <Badge variant="info">
                      <ShieldCheck size={12} />
                      PCI Compliant
                    </Badge>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default PaymentNew;
