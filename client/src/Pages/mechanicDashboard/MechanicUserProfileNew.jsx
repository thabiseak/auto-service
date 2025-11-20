import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Hash, 
  ArrowLeft,
  Edit,
  LayoutDashboard
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import MainLayout from "../../components/layout/MainLayout";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { Card, Button, Badge, Avatar } from "../../components/ui";
import "./MechanicUserProfileNew.css";

const MechanicUserProfileNew = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/mdashboard" },
    { icon: User, label: "Profile", path: "/mprofile", active: true }
  ];

  const sidebarContent = <Sidebar menuItems={sidebarItems} />;

  const navbarContent = (
    <Navbar
      breadcrumbs={[
        { label: "Mechanic", path: "/mdashboard" },
        { label: "Profile" }
      ]}
    />
  );

  const profileFields = [
    {
      icon: User,
      label: "Full Name",
      value: user?.firstname ? `${user.firstname} ${user.lastname}` : "N/A"
    },
    {
      icon: Mail,
      label: "Email Address",
      value: user?.email || "N/A"
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: user?.phone || "N/A"
    },
    {
      icon: Hash,
      label: "Mechanic ID",
      value: user?.idnumber || "N/A"
    },
    {
      icon: MapPin,
      label: "Address",
      value: user?.address || "N/A"
    }
  ];

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      <div className="mechanic-profile-premium">
        {/* Header */}
        <div className="profile-header">
          <Button 
            variant="ghost" 
            size="lg"
            onClick={() => navigate("/mdashboard")}
          >
            <ArrowLeft size={20} />
            Back to Dashboard
          </Button>
        </div>

        {/* Profile Card */}
        <div className="profile-container">
          <Card variant="elevated" className="profile-card">
            <Card.Body>
              <div className="profile-content">
                {/* Avatar Section */}
                <div className="avatar-section">
                  <Avatar
                    name={user?.firstname ? `${user.firstname} ${user.lastname}` : "Mechanic"}
                    size="2xl"
                    variant="gradient"
                  />
                  <div className="avatar-info">
                    <h1 className="profile-name">
                      {user?.firstname ? `${user.firstname} ${user.lastname}` : "Mechanic Profile"}
                    </h1>
                    <Badge variant="primary" size="lg">
                      <User size={16} />
                      Mechanic
                    </Badge>
                  </div>
                  {/* Edit button placeholder for future functionality */}
                  {/* <Button variant="outline" size="lg">
                    <Edit size={20} />
                    Edit Profile
                  </Button> */}
                </div>

                {/* Profile Details */}
                <div className="profile-details">
                  <h2 className="details-title">Personal Information</h2>
                  <div className="details-grid">
                    {profileFields.map((field, index) => {
                      const FieldIcon = field.icon;
                      return (
                        <div key={index} className="detail-item">
                          <div className="detail-icon">
                            <FieldIcon size={20} />
                          </div>
                          <div className="detail-content">
                            <span className="detail-label">{field.label}</span>
                            <span className="detail-value">{field.value}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="profile-actions">
                  <h2 className="details-title">Quick Actions</h2>
                  <div className="actions-grid">
                    <Card 
                      variant="elevated" 
                      className="action-card"
                      onClick={() => navigate("/mdashboard")}
                    >
                      <Card.Body>
                        <div className="action-content">
                          <div className="action-icon primary">
                            <LayoutDashboard size={24} />
                          </div>
                          <span className="action-label">Go to Dashboard</span>
                        </div>
                      </Card.Body>
                    </Card>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default MechanicUserProfileNew;
