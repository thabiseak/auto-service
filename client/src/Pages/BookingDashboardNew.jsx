import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye, 
  TrendingUp,
  DollarSign,
  AlertCircle,
  User,
  Wrench,
  Home,
  BookOpen,
  ClipboardList,
  Store,
  Mail
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import Sidebar from "../components/layout/Sidebar";
import PremiumNavbar from "../components/PremiumNavbar";
import { Card, Button, Badge, Table, Modal, Alert, Loading } from "../components/ui";
import UserModal from "../components/UserModal";
import "./BookingDashboardNew.css";

const BookingDashboardNew = () => {
  const userId = localStorage.getItem("userId");
  const [currentBooking, setCurrentBooking] = useState(null);
  const [allBookings, setAllBookings] = useState([]);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    ongoing: 0,
    completed: 0,
    paid: 0,
  });

  const toggleBookingModal = () => setShowBookingModal(!showBookingModal);

  useEffect(() => {
    fetchBooking();
  }, []);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `http://localhost:3000/api/getAllBookings/${userId}`
      );
      const data = response.data;
      
      if (response.status === 200) {
        const bookings = data.data;
        setAllBookings(bookings);
        
        // Calculate stats
        const statsCalc = {
          total: bookings.length,
          pending: bookings.filter(b => b.isAccepted === "pending").length,
          ongoing: bookings.filter(b => b.isAccepted === "accepted").length,
          completed: bookings.filter(b => b.isAccepted === "completed").length,
          paid: bookings.filter(b => b.isPaid).length,
        };
        setStats(statsCalc);
      } else {
        setError(data.error || "Failed to fetch bookings");
        Swal.fire({
          icon: "error",
          title: "Error",
          text: `Error: ${data.error}`,
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.error(error);
      setError("Failed to load bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (booking) => {
    setCurrentBooking(booking);
    setShowBookingModal(true);
  };

  // Get status badge variant
  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { variant: "warning", text: "Pending", icon: Clock },
      accepted: { variant: "info", text: "Ongoing", icon: TrendingUp },
      rejected: { variant: "error", text: "Rejected", icon: XCircle },
      completed: { variant: "success", text: "Completed", icon: CheckCircle },
    };
    return statusMap[status] || statusMap.pending;
  };

  // Sidebar menu items for customer
  const sidebarItems = [
    { icon: Home, label: "Home", path: "/homepage" },
    { icon: BookOpen, label: "Book Service", path: "/bookservice" },
    { icon: ClipboardList, label: "My Bookings", path: "/bookingdashboard", active: true },
    { icon: Wrench, label: "Services", path: "/servicepage" },
    { icon: Store, label: "Store", path: "/store" },
    { icon: Mail, label: "Contact", path: "/contactus" },
  ];

  const sidebarContent = <Sidebar menuItems={sidebarItems} />;

  const navbarContent = (
    <PremiumNavbar />
  );

  // Table columns configuration
  const columns = [
    {
      key: "customer",
      label: "Customer",
      render: (booking) => (
        <div className="customer-cell">
          <div className="customer-avatar">
            <User size={16} />
          </div>
          <div className="customer-info">
            <div className="customer-name">{booking.userId?.fullname || "N/A"}</div>
            <div className="customer-email">{booking.userId?.email || ""}</div>
          </div>
        </div>
      ),
    },
    {
      key: "mechanic",
      label: "Mechanic",
      render: (booking) => (
        <div className="mechanic-cell">
          <Wrench size={14} className="mechanic-icon" />
          <span>{booking.mechanicId?.firstname || "Not Assigned"}</span>
        </div>
      ),
    },
    {
      key: "datetime",
      label: "Date & Time",
      render: (booking) => (
        <div className="datetime-cell">
          <div className="datetime-row">
            <Calendar size={14} />
            <span>{booking.preferreddate}</span>
          </div>
          <div className="datetime-row">
            <Clock size={14} />
            <span>{booking.preferredtime}</span>
          </div>
        </div>
      ),
    },
    {
      key: "service",
      label: "Service",
      render: (booking) => (
        <div className="service-cell">
          {booking.selectedItem || "General Service"}
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (booking) => {
        const statusInfo = getStatusBadge(booking.isAccepted);
        const StatusIcon = statusInfo.icon;
        return (
          <Badge variant={statusInfo.variant}>
            <StatusIcon size={14} />
            {statusInfo.text}
          </Badge>
        );
      },
    },
    {
      key: "payment",
      label: "Payment",
      render: (booking) => (
        <Badge variant={booking.isPaid ? "success" : "error"}>
          {booking.isPaid ? (
            <>
              <CheckCircle size={14} />
              Paid
            </>
          ) : (
            <>
              <XCircle size={14} />
              Unpaid
            </>
          )}
        </Badge>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (booking) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleViewDetails(booking)}
        >
          <Eye size={16} />
          View Details
        </Button>
      ),
    },
  ];

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      {showBookingModal && (
        <UserModal
          bookingDetails={currentBooking}
          toggleModal={toggleBookingModal}
          showModal={showBookingModal}
        />
      )}

      <div className="booking-dashboard-premium">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">My Bookings</h1>
            <p className="dashboard-subtitle">
              Track and manage all your service bookings
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper primary">
                  <ClipboardList size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Total Bookings</div>
                  <div className="stat-value">{stats.total}</div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper warning">
                  <Clock size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Pending</div>
                  <div className="stat-value">{stats.pending}</div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper info">
                  <TrendingUp size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Ongoing</div>
                  <div className="stat-value">{stats.ongoing}</div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper success">
                  <CheckCircle size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Completed</div>
                  <div className="stat-value">{stats.completed}</div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper accent">
                  <DollarSign size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Paid</div>
                  <div className="stat-value">{stats.paid}</div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {/* Bookings Table */}
        <Card variant="elevated" className="bookings-table-card">
          <Card.Header>
            <h2 className="table-title">All Bookings</h2>
          </Card.Header>
          <Card.Body>
            {loading ? (
              <div className="loading-container">
                <Loading size="lg" text="Loading your bookings..." />
              </div>
            ) : allBookings.length === 0 ? (
              <div className="empty-state">
                <AlertCircle size={48} className="empty-icon" />
                <h3 className="empty-title">No Bookings Yet</h3>
                <p className="empty-description">
                  You haven't made any service bookings yet. Book your first service to get started!
                </p>
                <Button variant="primary" size="lg" onClick={() => window.location.href = "/bookservice"}>
                  <BookOpen size={20} />
                  Book a Service
                </Button>
              </div>
            ) : (
              <Table columns={columns} data={allBookings} hover striped />
            )}
          </Card.Body>
        </Card>
      </div>
    </MainLayout>
  );
};

export default BookingDashboardNew;
