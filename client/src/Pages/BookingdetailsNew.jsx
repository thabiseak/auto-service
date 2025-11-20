import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, User, Mail, Phone, Car, Wrench, MessageSquare } from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import { MainLayout, Sidebar } from "../components/layout";
import PremiumNavbar from "../components/PremiumNavbar";
import { Button, Input, Card, Badge, Alert } from "../components/ui";
import "./BookingdetailsNew.css";

function BookingDetailsNew() {
  const { user, addedItem } = useAuth();
  const [allMechanics, setAllMechanics] = useState([]);
  const [userName, setUserName] = useState(user?.fullname || "");
  const [userEmail, setUserEmail] = useState(user?.email || "");
  const [mobileNumber, setMobileNumber] = useState(user?.phone || "");
  const [selectedMechanic, setSelectedMechanic] = useState("");
  const [selectedItem, setSelectedItem] = useState(addedItem || "");
  const [yearError, setYearError] = useState("");
  const [loading, setLoading] = useState(false);
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    vehicleMake: "",
    vehicleModel: "",
    vehicleNumber: "",
    manufacturedYear: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  useEffect(() => {
    const fetchMechanics = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/bookingSlot/getAllMechanics",
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
        if (response.status === 200) {
          setAllMechanics(response.data.data);
        }
      } catch (error) {
        console.error("Error during getting mechanics", error);
      }
    };

    fetchMechanics();
  }, []);

  useEffect(() => {
    if (addedItem) {
      setSelectedItem(addedItem);
    }
  }, [addedItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'manufacturedYear') {
      const year = parseInt(value);
      if (year > currentYear) {
        setYearError(`Year cannot be greater than ${currentYear}`);
      } else {
        setYearError("");
      }
    }
    
    setForm(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleMechanicChange = (e) => {
    const mechanicId = e.target.value;
    setSelectedMechanic(mechanicId);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.vehicleMake ||
      !form.vehicleModel ||
      !form.vehicleNumber ||
      !form.manufacturedYear ||
      !userName ||
      !mobileNumber ||
      !userEmail
    ) {
      Swal.fire({
        icon: "error",
        title: "Missing Fields",
        text: "Please fill in all required fields.",
      });
      return;
    }

    if (yearError) {
      Swal.fire({
        icon: "error",
        title: "Invalid Year",
        text: yearError,
      });
      return;
    }

    setLoading(true);

    const bookingData = {
      userId: user._id,
      mechanicId: selectedMechanic,
      userName,
      userEmail,
      mobileNumber,
      vehicleMake: form.vehicleMake,
      vehicleModel: form.vehicleModel,
      vehicleNumber: form.vehicleNumber,
      manufacturedYear: form.manufacturedYear,
      preferredDate: form.preferredDate,
      preferredTime: form.preferredTime,
      message: form.message,
      selectedItem,
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/api/booking",
        bookingData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        Swal.fire({
          icon: "success",
          title: "Booking Successful",
          text: "Your booking has been created successfully!",
          confirmButtonText: "OK",
        });
        navigate("/bookings");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Booking Failed",
        text: error.response?.data?.error || "An error occurred. Please try again.",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  const sidebarContent = (
    <Sidebar
      menuItems={[
        { label: "Home", path: "/", icon: "🏠" },
        { label: "Book Service", path: "/ebservice", icon: "📅", active: true },
        { label: "My Bookings", path: "/bookings", icon: "📋" },
        { label: "Services", path: "/servicepage", icon: "🔧" },
        { label: "Store", path: "/store", icon: "🛒" },
        { label: "Contact", path: "/contact", icon: "📞" },
      ]}
    />
  );

  const navbarContent = (
    <PremiumNavbar />
  );

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      <div className="booking-details-premium">
        <div className="booking-details-container">
          <div className="booking-header">
            <h1 className="page-title">Create Booking</h1>
            <p className="page-subtitle">
              Fill in the details below to schedule your vehicle service
            </p>
          </div>

          {yearError && (
            <Alert variant="error" closable onClose={() => setYearError("")}>
              {yearError}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="booking-form-premium">
            <div className="booking-form-grid">
              {/* Personal Information Card */}
              <Card variant="elevated">
                <Card.Header>
                  <h2 className="card-title">
                    <User size={20} />
                    Personal Information
                  </h2>
                </Card.Header>
                <Card.Body>
                  <div className="form-section">
                    <Input
                      label="Full Name"
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      leftIcon={<User size={18} />}
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      leftIcon={<Mail size={18} />}
                      required
                    />
                    <Input
                      label="Mobile Number"
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      leftIcon={<Phone size={18} />}
                      required
                    />
                  </div>
                </Card.Body>
              </Card>

              {/* Vehicle Information Card */}
              <Card variant="elevated">
                <Card.Header>
                  <h2 className="card-title">
                    <Car size={20} />
                    Vehicle Information
                  </h2>
                </Card.Header>
                <Card.Body>
                  <div className="form-section">
                    <Input
                      label="Vehicle Make"
                      type="text"
                      name="vehicleMake"
                      value={form.vehicleMake}
                      onChange={handleChange}
                      placeholder="e.g., Toyota, Honda"
                      leftIcon={<Car size={18} />}
                      required
                    />
                    <Input
                      label="Vehicle Model"
                      type="text"
                      name="vehicleModel"
                      value={form.vehicleModel}
                      onChange={handleChange}
                      placeholder="e.g., Corolla, Civic"
                      leftIcon={<Car size={18} />}
                      required
                    />
                    <Input
                      label="Vehicle Number"
                      type="text"
                      name="vehicleNumber"
                      value={form.vehicleNumber}
                      onChange={handleChange}
                      placeholder="e.g., ABC-1234"
                      leftIcon={<Car size={18} />}
                      required
                    />
                    <Input
                      label="Manufactured Year"
                      type="number"
                      name="manufacturedYear"
                      value={form.manufacturedYear}
                      onChange={handleChange}
                      placeholder={`e.g., ${currentYear}`}
                      max={currentYear}
                      leftIcon={<Calendar size={18} />}
                      error={yearError}
                      required
                    />
                  </div>
                </Card.Body>
              </Card>

              {/* Service Details Card */}
              <Card variant="elevated">
                <Card.Header>
                  <h2 className="card-title">
                    <Wrench size={20} />
                    Service Details
                  </h2>
                </Card.Header>
                <Card.Body>
                  <div className="form-section">
                    <div className="input-group">
                      <label className="input-label">
                        <Wrench size={16} />
                        Select Mechanic
                      </label>
                      <select
                        className="premium-select"
                        value={selectedMechanic}
                        onChange={handleMechanicChange}
                        required
                      >
                        <option value="">Choose a mechanic</option>
                        {allMechanics.map((mechanic) => (
                          <option key={mechanic._id} value={mechanic._id}>
                            {mechanic.fullname} - {mechanic.specialization}
                          </option>
                        ))}
                      </select>
                    </div>

                    <Input
                      label="Selected Service"
                      type="text"
                      value={selectedItem}
                      onChange={(e) => setSelectedItem(e.target.value)}
                      placeholder="e.g., Oil Change, Brake Service"
                      leftIcon={<Wrench size={18} />}
                    />

                    <Input
                      label="Preferred Date"
                      type="date"
                      name="preferredDate"
                      value={form.preferredDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      leftIcon={<Calendar size={18} />}
                      required
                    />

                    <Input
                      label="Preferred Time"
                      type="time"
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={handleChange}
                      leftIcon={<Clock size={18} />}
                      required
                    />
                  </div>
                </Card.Body>
              </Card>

              {/* Additional Information Card */}
              <Card variant="elevated">
                <Card.Header>
                  <h2 className="card-title">
                    <MessageSquare size={20} />
                    Additional Information
                  </h2>
                </Card.Header>
                <Card.Body>
                  <div className="form-section">
                    <div className="input-group">
                      <label className="input-label">
                        <MessageSquare size={16} />
                        Message (Optional)
                      </label>
                      <textarea
                        className="premium-textarea"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Any specific requirements or concerns..."
                        rows={6}
                      />
                    </div>

                    {selectedItem && (
                      <div className="selected-service-badge">
                        <Badge variant="primary" size="lg">
                          Service: {selectedItem}
                        </Badge>
                      </div>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </div>

            {/* Action Buttons */}
            <div className="booking-actions">
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
              >
                Create Booking
              </Button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}

export default BookingDetailsNew;
