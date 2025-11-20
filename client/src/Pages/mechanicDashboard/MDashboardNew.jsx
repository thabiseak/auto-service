import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { 
  LayoutDashboard,
  ClipboardList,
  User,
  Settings,
  Bell,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Wrench,
  Calendar,
  DollarSign,
  AlertCircle,
  RefreshCw
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import MainLayout from "../../components/layout/MainLayout";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { Card, Badge, Button, Loading, Alert } from "../../components/ui";
import MechanicModalNew from "./MechanicModalNew";
import "./MDashboardNew.css";

const MDashboardNew = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [notification, setNotification] = useState([]);
  const [bookingDetails, setBookingDetails] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  
  const [stats, setStats] = useState({
    all: 0,
    pending: 0,
    accepted: 0,
    rejected: 0,
    completed: 0
  });

  // Sidebar menu items for mechanic
  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/mdashboard", active: true },
    { icon: ClipboardList, label: "Work Queue", path: "/mdashboard" },
    { icon: Wrench, label: "Add Work", path: "/addwork" },
    { icon: User, label: "Profile", path: "/mprofile" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const sidebarContent = <Sidebar menuItems={sidebarItems} />;

  const navbarContent = (
    <Navbar
      breadcrumbs={[
        { label: "Mechanic", path: "/mdashboard" },
        { label: "Dashboard" }
      ]}
    />
  );

  useEffect(() => {
    if (user) {
      fetchAllDetails();
    }
  }, [user]);

  const fetchAllDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      localStorage.removeItem("bookingId");
      localStorage.removeItem("workItems");
      
      await Promise.all([
        getAllNotification(),
        getAllBookingDetails()
      ]);
    } catch (error) {
      console.error("Error fetching details:", error);
      setError("Failed to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getAllNotification = async () => {
    if (user) {
      try {
        const response = await fetch(
          `http://localhost:3000/api/notification/getNotificationForMechanic/${user._id}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          }
        );

        const result = await response.json();
        if (response.ok) {
          setNotification(result.data.reverse());
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    }
  };

  const getAllBookingDetails = async () => {
    if (user) {
      try {
        const response = await fetch(
          `http://localhost:3000/api/bookingForMechanic/${user._id}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
          }
        );
        const data = await response.json();
        
        if (response.ok) {
          const bookings = data.data;
          setBookingDetails(bookings);

          setStats({
            all: bookings.length,
            pending: bookings.filter(b => b.isAccepted === "pending").length,
            accepted: bookings.filter(b => b.isAccepted === "accepted").length,
            rejected: bookings.filter(b => b.isAccepted === "rejected").length,
            completed: bookings.filter(b => b.isAccepted === "completed").length
          });
        }
      } catch (error) {
        console.error("Error fetching booking details:", error);
      }
    }
  };

  const handleNotificationClick = async (bookingId) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/bookingById/${bookingId}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );
      const data = await response.json();
      
      if (response.ok) {
        setSelectedBooking(data.data);
        setShowNotifications(false);
        setShowBookingModal(true);
      }
    } catch (error) {
      console.error("Error fetching booking by ID:", error);
    }
  };

  const closeBookingModal = () => {
    setShowBookingModal(false);
    setSelectedBooking(null);
    fetchAllDetails();
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { variant: "warning", icon: Clock },
      accepted: { variant: "info", icon: Wrench },
      rejected: { variant: "error", icon: XCircle },
      completed: { variant: "success", icon: CheckCircle },
    };
    return statusMap[status] || statusMap.pending;
  };

  const statCards = [
    {
      id: "pending",
      title: "Pending Works",
      value: stats.pending,
      icon: Clock,
      gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
      percentage: stats.all > 0 ? (stats.pending / stats.all) * 100 : 0
    },
    {
      id: "accepted",
      title: "Ongoing Work",
      value: stats.accepted,
      icon: Wrench,
      gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
      percentage: stats.all > 0 ? (stats.accepted / stats.all) * 100 : 0
    },
    {
      id: "rejected",
      title: "Rejected Works",
      value: stats.rejected,
      icon: XCircle,
      gradient: "linear-gradient(135deg, #ef4444, #dc2626)",
      percentage: stats.all > 0 ? (stats.rejected / stats.all) * 100 : 0
    },
    {
      id: "completed",
      title: "Work Completed",
      value: stats.completed,
      icon: CheckCircle,
      gradient: "linear-gradient(135deg, #10b981, #059669)",
      percentage: stats.all > 0 ? (stats.completed / stats.all) * 100 : 0
    }
  ];

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      {showBookingModal && selectedBooking && (
        <MechanicModalNew
          bookingDetails={selectedBooking}
          toggleModal={closeBookingModal}
          showModal={showBookingModal}
        />
      )}

      <div className="mechanic-dashboard-premium">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <Badge variant="primary" size="lg">
              <LayoutDashboard size={16} />
              Mechanic Dashboard
            </Badge>
            <h1 className="dashboard-title">
              {user ? `${user.firstname} ${user.lastname}` : "Dashboard"}
            </h1>
            <p className="dashboard-subtitle">
              Manage your work queue and track your progress
            </p>
          </div>
          <div className="header-actions">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell size={20} />
              Notifications
              {notification.length > 0 && (
                <Badge variant="error" size="sm">{notification.length}</Badge>
              )}
            </Button>
            <Button 
              variant="ghost" 
              size="lg"
              onClick={fetchAllDetails}
            >
              <RefreshCw size={20} />
            </Button>
          </div>
        </div>

        {/* Notifications Panel */}
        {showNotifications && (
          <Card variant="elevated" className="notifications-panel">
            <Card.Header>
              <div className="notifications-header">
                <h3 className="notifications-title">
                  <Bell size={20} />
                  Notifications ({notification.length})
                </h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setShowNotifications(false)}
                >
                  Close
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              {notification.length === 0 ? (
                <div className="empty-notifications">
                  <Bell size={32} className="empty-icon" />
                  <p>No new notifications</p>
                </div>
              ) : (
                <div className="notifications-list">
                  {notification.map((note, index) => {
                    const matchedBooking = bookingDetails.find(
                      b => b._id === note.bookingId
                    );
                    const statusInfo = matchedBooking 
                      ? getStatusBadge(matchedBooking.isAccepted)
                      : null;

                    return (
                      <div
                        key={index}
                        className="notification-item"
                        onClick={() => handleNotificationClick(note.bookingId)}
                      >
                        <div className="notification-content">
                          <h4 className="notification-topic">{note.topic}</h4>
                          <p className="notification-from">
                            From: {note.recieverId?.fullname || "Unknown"}
                          </p>
                        </div>
                        {statusInfo && (
                          <Badge variant={statusInfo.variant} size="sm" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </Card.Body>
          </Card>
        )}

        {/* Error Alert */}
        {error && (
          <Alert variant="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="loading-container">
            <Loading size="lg" text="Loading your dashboard..." />
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="stats-grid">
              {statCards.map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <Card key={stat.id} variant="elevated" className="stat-card">
                    <Card.Body>
                      <div className="stat-card-content">
                        <div className="stat-header">
                          <div 
                            className="stat-icon-wrapper"
                            style={{ background: stat.gradient }}
                          >
                            <StatIcon size={28} />
                          </div>
                          <h3 className="stat-title">{stat.title}</h3>
                        </div>
                        
                        <div className="stat-value">{stat.value}</div>
                        
                        <div className="stat-progress-bar">
                          <div 
                            className="stat-progress-fill"
                            style={{ 
                              width: `${stat.percentage}%`,
                              background: stat.gradient
                            }}
                          />
                        </div>
                        
                        <div className="stat-footer">
                          <span className="stat-percentage">
                            {stat.percentage.toFixed(1)}%
                          </span>
                          <span className="stat-label">of total work</span>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="quick-actions-section">
              <h2 className="section-title">Quick Actions</h2>
              <div className="quick-actions-grid">
                <Card 
                  variant="elevated" 
                  className="action-card"
                  onClick={() => navigate("/addwork")}
                >
                  <Card.Body>
                    <div className="action-content">
                      <div className="action-icon primary">
                        <Wrench size={24} />
                      </div>
                      <div className="action-info">
                        <h3 className="action-title">Add Work</h3>
                        <p className="action-description">
                          Create new work entry and invoice
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                <Card 
                  variant="elevated" 
                  className="action-card"
                  onClick={() => navigate("/mprofile")}
                >
                  <Card.Body>
                    <div className="action-content">
                      <div className="action-icon success">
                        <User size={24} />
                      </div>
                      <div className="action-info">
                        <h3 className="action-title">My Profile</h3>
                        <p className="action-description">
                          View and update your profile
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default MDashboardNew;
