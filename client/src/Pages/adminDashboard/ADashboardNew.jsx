import { useState, useEffect } from "react";
import axios from "axios";
import { 
  LayoutDashboard,
  Users,
  Wrench,
  DollarSign,
  Calendar,
  TrendingUp,
  TrendingDown,
  Activity,
  ClipboardList,
  Store,
  Settings,
  LogOut,
  Home
} from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { Card, Badge, Loading, Alert } from "../../components/ui";
import "./ADashboardNew.css";

const ADashboardNew = () => {
  const [stats, setStats] = useState({
    users: { count: 0, trend: 0 },
    mechanics: { count: 0, trend: 0 },
    bookings: { count: 0, trend: 0 },
    earnings: { total: 0, trend: 0 }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sidebar menu items for admin
  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard", active: true },
    { icon: ClipboardList, label: "Manage Bookings", path: "/admin/managebooking" },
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
        { label: "Dashboard" }
      ]}
    />
  );

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all data in parallel
      const [usersRes, mechanicsRes, bookingsRes] = await Promise.all([
        axios.get("http://localhost:3000/api/userCount/getAllUsers"),
        axios.get("http://localhost:3000/api/mechanicCount/getAllMechanics"),
        axios.get("http://localhost:3000/api/bookingCount/getAllBookings")
      ]);

      // Calculate earnings from bookings
      const bookings = bookingsRes.data.data;
      const totalEarnings = bookings.reduce((acc, booking) => acc + (booking.netTotal || 0), 0);

      setStats({
        users: { count: usersRes.data.data.length, trend: 12.5 },
        mechanics: { count: mechanicsRes.data.data.length, trend: 8.3 },
        bookings: { count: bookings.length, trend: 15.7 },
        earnings: { total: totalEarnings, trend: 22.4 }
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      setError("Failed to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      id: "users",
      title: "Total Users",
      value: stats.users.count,
      icon: Users,
      gradient: "linear-gradient(135deg, #3b82f6, #2563eb)",
      trend: stats.users.trend,
      link: "/admin/users"
    },
    {
      id: "mechanics",
      title: "Active Mechanics",
      value: stats.mechanics.count,
      icon: Wrench,
      gradient: "linear-gradient(135deg, #a855f7, #9333ea)",
      trend: stats.mechanics.trend,
      link: "/admin/mechanics"
    },
    {
      id: "bookings",
      title: "Total Bookings",
      value: stats.bookings.count,
      icon: Calendar,
      gradient: "linear-gradient(135deg, #10b981, #059669)",
      trend: stats.bookings.trend,
      link: "/admin/managebooking"
    },
    {
      id: "earnings",
      title: "Total Earnings",
      value: `₹${stats.earnings.total.toLocaleString()}`,
      icon: DollarSign,
      gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
      trend: stats.earnings.trend,
      link: null
    }
  ];

  const handleCardClick = (link) => {
    if (link) {
      window.location.href = link;
    }
  };

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      <div className="admin-dashboard-premium">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <Badge variant="primary" size="lg">
              <LayoutDashboard size={16} />
              Admin Panel
            </Badge>
            <h1 className="dashboard-title">Dashboard Overview</h1>
            <p className="dashboard-subtitle">
              Monitor your platform's performance and key metrics
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="loading-container">
            <Loading size="lg" text="Loading dashboard data..." />
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="stats-grid">
              {statCards.map((stat) => {
                const StatIcon = stat.icon;
                const isPositiveTrend = stat.trend > 0;
                const TrendIcon = isPositiveTrend ? TrendingUp : TrendingDown;

                return (
                  <Card
                    key={stat.id}
                    variant="elevated"
                    className={`stat-card ${stat.link ? 'clickable' : ''}`}
                    onClick={() => handleCardClick(stat.link)}
                  >
                    <Card.Body>
                      <div className="stat-card-content">
                        {/* Icon */}
                        <div 
                          className="stat-icon-wrapper"
                          style={{ background: stat.gradient }}
                        >
                          <StatIcon size={28} />
                        </div>

                        {/* Content */}
                        <div className="stat-details">
                          <div className="stat-header">
                            <span className="stat-title">{stat.title}</span>
                            <div className={`stat-trend ${isPositiveTrend ? 'positive' : 'negative'}`}>
                              <TrendIcon size={16} />
                              <span>{Math.abs(stat.trend)}%</span>
                            </div>
                          </div>
                          <div className="stat-value">{stat.value}</div>
                          {stat.link && (
                            <div className="stat-link">View Details →</div>
                          )}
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
                  onClick={() => window.location.href = "/admin/managebooking"}
                >
                  <Card.Body>
                    <div className="action-content">
                      <div className="action-icon booking">
                        <ClipboardList size={24} />
                      </div>
                      <div className="action-info">
                        <h3 className="action-title">Manage Bookings</h3>
                        <p className="action-description">
                          View and manage all service bookings
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                <Card 
                  variant="elevated" 
                  className="action-card"
                  onClick={() => window.location.href = "/admin/inventory"}
                >
                  <Card.Body>
                    <div className="action-content">
                      <div className="action-icon inventory">
                        <Store size={24} />
                      </div>
                      <div className="action-info">
                        <h3 className="action-title">Inventory Management</h3>
                        <p className="action-description">
                          Manage parts and supplies
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                <Card 
                  variant="elevated" 
                  className="action-card"
                  onClick={() => window.location.href = "/admin/users"}
                >
                  <Card.Body>
                    <div className="action-content">
                      <div className="action-icon users">
                        <Users size={24} />
                      </div>
                      <div className="action-info">
                        <h3 className="action-title">User Management</h3>
                        <p className="action-description">
                          View and manage customer accounts
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>

                <Card 
                  variant="elevated" 
                  className="action-card"
                  onClick={() => window.location.href = "/admin/mechanics"}
                >
                  <Card.Body>
                    <div className="action-content">
                      <div className="action-icon mechanics">
                        <Wrench size={24} />
                      </div>
                      <div className="action-info">
                        <h3 className="action-title">Mechanic Management</h3>
                        <p className="action-description">
                          Manage mechanic profiles and assignments
                        </p>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            </div>

            {/* Activity Overview */}
            <Card variant="elevated" className="activity-card">
              <Card.Header>
                <div className="activity-header">
                  <Activity size={24} />
                  <h2 className="section-title">Recent Activity</h2>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="activity-placeholder">
                  <Activity size={48} className="placeholder-icon" />
                  <h3 className="placeholder-title">Activity Feed Coming Soon</h3>
                  <p className="placeholder-description">
                    Real-time updates on bookings, payments, and system events will appear here.
                  </p>
                </div>
              </Card.Body>
            </Card>
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default ADashboardNew;
