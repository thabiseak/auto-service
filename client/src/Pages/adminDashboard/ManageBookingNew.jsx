import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { 
  ClipboardList,
  Users,
  Wrench,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Edit,
  Eye,
  Filter,
  Search,
  LayoutDashboard,
  Store,
  Settings
} from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { Card, Button, Badge, Table, Modal, Input, Alert, Loading } from "../../components/ui";
import EditBookingModal from "./EditBooking";
import "./ManageBookingNew.css";

const ManageBookingNew = () => {
  const [currentBooking, setCurrentBooking] = useState(null);
  const [allBookings, setAllBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [allMechanics, setAllMechanics] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    completed: 0,
    rejected: 0
  });

  // Sidebar menu items for admin
  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: ClipboardList, label: "Manage Bookings", path: "/admin/managebooking", active: true },
    { icon: Users, label: "Users", path: "/admin/users" },
    { icon: Wrench, label: "Mechanics", path: "/admin/mechanics" },
    { icon: Store, label: "Inventory", path: "/admin/inventory" },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
  ];

  const sidebarContent = <Sidebar menuItems={sidebarItems} />;

  const navbarContent = (
    <Navbar
      breadcrumbs={[
        { label: "Admin", path: "/admin/dashboard" },
        { label: "Manage Bookings" }
      ]}
    />
  );

  useEffect(() => {
    fetchBooking();
    fetchMechanics();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [allBookings, searchTerm, filterStatus]);

  const fetchBooking = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `http://localhost:3000/api/admin/getAllBookings`
      );
      const data = response.data;
      
      if (response.status === 200) {
        const bookings = data.data;
        setAllBookings(bookings);
        
        // Calculate stats
        setStats({
          total: bookings.length,
          pending: bookings.filter(b => b.isAccepted === "pending").length,
          accepted: bookings.filter(b => b.isAccepted === "accepted").length,
          completed: bookings.filter(b => b.isAccepted === "completed").length,
          rejected: bookings.filter(b => b.isAccepted === "rejected").length
        });
      } else {
        setError(data.error || "Failed to fetch bookings");
      }
    } catch (error) {
      console.error(error);
      setError("Failed to load bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchMechanics = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/bookingSlot/getAllMechanics"
      );
      if (response.status === 200) {
        setAllMechanics(response.data.data);
      }
    } catch (error) {
      console.error("Error during getting mechanics", error);
    }
  };

  const filterBookings = () => {
    let filtered = allBookings;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(booking => 
        booking.userId?.fullname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.mechanicId?.firstname?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (filterStatus !== "all") {
      filtered = filtered.filter(booking => booking.isAccepted === filterStatus);
    }

    setFilteredBookings(filtered);
  };

  const handleEdit = (booking) => {
    setCurrentBooking(booking);
    setIsEditModalOpen(true);
  };

  const handleSave = async (assignedMechanicId) => {
    try {
      const response = await axios.post(
        `http://localhost:3000/api/admin/assignMechanic/${currentBooking._id}`,
        { mechanicId: assignedMechanicId }
      );
      
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Mechanic assigned successfully",
          confirmButtonText: "OK",
        });
        fetchBooking();
        setIsEditModalOpen(false);
        setCurrentBooking(null);
      }
    } catch (error) {
      console.error("Error during updating booking", error);
      Swal.fire({
        icon: "error",
        title: "Update Failed!",
        text: "Cannot assign mechanic.",
        confirmButtonText: "OK",
      });
    }
  };

  // Get status badge variant
  const getStatusBadge = (status) => {
    const statusMap = {
      pending: { variant: "warning", text: "Pending", icon: Clock },
      accepted: { variant: "info", text: "Ongoing", icon: CheckCircle },
      rejected: { variant: "error", text: "Rejected", icon: XCircle },
      completed: { variant: "success", text: "Completed", icon: CheckCircle },
    };
    return statusMap[status] || statusMap.pending;
  };

  // Table columns
  const columns = [
    {
      key: "customer",
      label: "Customer",
      render: (booking) => (
        <div className="customer-cell">
          <div className="customer-avatar">
            <Users size={16} />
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
          variant="primary"
          size="sm"
          onClick={() => handleEdit(booking)}
        >
          <Edit size={16} />
          Assign
        </Button>
      ),
    },
  ];

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      {isEditModalOpen && (
        <EditBookingModal
          currentBooking={currentBooking}
          allMechanics={allMechanics}
          onClose={() => setIsEditModalOpen(false)}
          onSubmit={handleSave}
        />
      )}

      <div className="manage-booking-premium">
        {/* Header */}
        <div className="booking-header">
          <div>
            <Badge variant="primary" size="lg">
              <ClipboardList size={16} />
              Booking Management
            </Badge>
            <h1 className="booking-title">Manage Bookings</h1>
            <p className="booking-subtitle">
              View and manage all service bookings and mechanic assignments
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper total">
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
                <div className="stat-icon-wrapper pending">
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
                <div className="stat-icon-wrapper ongoing">
                  <Wrench size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Ongoing</div>
                  <div className="stat-value">{stats.accepted}</div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper completed">
                  <CheckCircle size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Completed</div>
                  <div className="stat-value">{stats.completed}</div>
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
            <div className="table-header">
              <h2 className="table-title">All Bookings</h2>
              <div className="table-actions">
                <Input
                  leftIcon={Search}
                  placeholder="Search by customer or mechanic..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select 
                  className="filter-select"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="accepted">Ongoing</option>
                  <option value="completed">Completed</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          </Card.Header>
          <Card.Body>
            {loading ? (
              <div className="loading-container">
                <Loading size="lg" text="Loading bookings..." />
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="empty-state">
                <ClipboardList size={48} className="empty-icon" />
                <h3 className="empty-title">No Bookings Found</h3>
                <p className="empty-description">
                  {searchTerm || filterStatus !== "all" 
                    ? "Try adjusting your search or filter criteria."
                    : "No bookings have been created yet."}
                </p>
              </div>
            ) : (
              <Table columns={columns} data={filteredBookings} hover striped />
            )}
          </Card.Body>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ManageBookingNew;
