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
  Settings
} from "lucide-react";
import { Card, Badge, Spinner, Alert } from "../../components/ui";
import "./ADashboardNew.css";

const ADashboard = () => {
  // ... (state and effects remain same)

  return (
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
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <Spinner size="xl" variant="primary" />
            <p style={{ color: '#64748b', fontSize: '16px', fontWeight: '500' }}>Loading dashboard data...</p>
          </div>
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
  );
};

export default ADashboard;
