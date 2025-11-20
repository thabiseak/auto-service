import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import { 
  X, 
  Car, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  MessageSquare,
  CheckCircle,
  XCircle,
  Plus,
  Hash
} from "lucide-react";
import { Card, Button, Badge, Modal } from "../../components/ui";
import "./MechanicModalNew.css";

const MechanicModalNew = ({ showModal, toggleModal, bookingDetails }) => {
  const navigate = useNavigate();

  if (!bookingDetails) return null;

  const handleAccept = async () => {
    try {
      const response = await axios.post(
        `http://localhost:3000/api/acceptBooking/${bookingDetails._id}`,
        {}
      );
      if (response.status === 200) {
        closeModal();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Booking accepted successfully!",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to accept booking. Please try again.",
      });
    }
  };

  const handleReject = async () => {
    try {
      const response = await axios.post(
        `http://localhost:3000/api/rejectBooking/${bookingDetails._id}`,
        {}
      );
      if (response.status === 200) {
        closeModal();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Booking rejected",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to reject booking. Please try again.",
      });
    }
  };

  const handleAddWork = async () => {
    localStorage.setItem("bookingId", bookingDetails._id);
    navigate("/addwork", { state: { bookingDetails } });
  };

  const closeModal = () => {
    toggleModal();
    localStorage.removeItem("bookingId");
  };

  const getStatusBadge = () => {
    const statusMap = {
      pending: { variant: "warning", label: "Pending", icon: Clock },
      accepted: { variant: "info", label: "Accepted", icon: CheckCircle },
      rejected: { variant: "error", label: "Rejected", icon: XCircle },
      completed: { variant: "success", label: "Completed", icon: CheckCircle },
    };
    return statusMap[bookingDetails.isAccepted] || statusMap.pending;
  };

  const statusInfo = getStatusBadge();
  const StatusIcon = statusInfo.icon;

  const vehicleDetails = [
    { icon: Car, label: "Vehicle Make", value: bookingDetails.vehiclemake },
    { icon: Car, label: "Vehicle Type", value: bookingDetails.vehicletype },
    { icon: Hash, label: "Vehicle Number", value: bookingDetails.vehiclenumber },
    { icon: Calendar, label: "Manufactured Year", value: bookingDetails.manufecturedyear },
  ];

  const schedulingDetails = [
    { icon: Calendar, label: "Preferred Date", value: bookingDetails.preferreddate },
    { icon: Clock, label: "Preferred Time", value: bookingDetails.preferredtime },
  ];

  const customerDetails = [
    { icon: User, label: "Owner Name", value: bookingDetails.vehicleownername },
    { icon: Phone, label: "Mobile Number", value: bookingDetails.mobilenumber },
    { icon: Mail, label: "Email", value: bookingDetails.email },
  ];

  return (
    <Modal isOpen={showModal} onClose={closeModal} size="xl">
      <div className="mechanic-modal-premium">
        {/* Header */}
        <div className="modal-header-premium">
          <div className="header-left">
            <h2 className="modal-title-premium">Booking Details</h2>
            <Badge variant={statusInfo.variant} size="lg">
              <StatusIcon size={16} />
              {statusInfo.label}
            </Badge>
          </div>
          <Button variant="ghost" size="sm" onClick={closeModal}>
            <X size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="modal-content-premium">
          {/* Vehicle Information */}
          <Card variant="elevated" className="info-section">
            <Card.Header>
              <h3 className="section-title">
                <Car size={20} />
                Vehicle Information
              </h3>
            </Card.Header>
            <Card.Body>
              <div className="info-grid">
                {vehicleDetails.map((detail, index) => {
                  const DetailIcon = detail.icon;
                  return (
                    <div key={index} className="info-item">
                      <div className="info-icon">
                        <DetailIcon size={18} />
                      </div>
                      <div className="info-content">
                        <span className="info-label">{detail.label}</span>
                        <span className="info-value">{detail.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card.Body>
          </Card>

          {/* Scheduling Information */}
          <Card variant="elevated" className="info-section">
            <Card.Header>
              <h3 className="section-title">
                <Calendar size={20} />
                Scheduling
              </h3>
            </Card.Header>
            <Card.Body>
              <div className="info-grid">
                {schedulingDetails.map((detail, index) => {
                  const DetailIcon = detail.icon;
                  return (
                    <div key={index} className="info-item">
                      <div className="info-icon">
                        <DetailIcon size={18} />
                      </div>
                      <div className="info-content">
                        <span className="info-label">{detail.label}</span>
                        <span className="info-value">{detail.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card.Body>
          </Card>

          {/* Customer Information */}
          <Card variant="elevated" className="info-section">
            <Card.Header>
              <h3 className="section-title">
                <User size={20} />
                Customer Information
              </h3>
            </Card.Header>
            <Card.Body>
              <div className="info-grid">
                {customerDetails.map((detail, index) => {
                  const DetailIcon = detail.icon;
                  return (
                    <div key={index} className="info-item">
                      <div className="info-icon">
                        <DetailIcon size={18} />
                      </div>
                      <div className="info-content">
                        <span className="info-label">{detail.label}</span>
                        <span className="info-value">{detail.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card.Body>
          </Card>

          {/* Message */}
          {bookingDetails.message && (
            <Card variant="elevated" className="info-section">
              <Card.Header>
                <h3 className="section-title">
                  <MessageSquare size={20} />
                  Customer Message
                </h3>
              </Card.Header>
              <Card.Body>
                <p className="message-text">{bookingDetails.message}</p>
              </Card.Body>
            </Card>
          )}
        </div>

        {/* Actions */}
        <div className="modal-actions-premium">
          {bookingDetails.isAccepted === "pending" && (
            <>
              <Button 
                variant="success" 
                size="lg"
                onClick={handleAccept}
                fullWidth
              >
                <CheckCircle size={20} />
                Accept Booking
              </Button>
              <Button 
                variant="error" 
                size="lg"
                onClick={handleReject}
                fullWidth
              >
                <XCircle size={20} />
                Reject Booking
              </Button>
            </>
          )}

          {bookingDetails.isAccepted === "accepted" && (
            <Button 
              variant="primary" 
              size="lg"
              onClick={handleAddWork}
              fullWidth
            >
              <Plus size={20} />
              Add Work Items
            </Button>
          )}

          {bookingDetails.isAccepted === "completed" && (
            <div className="status-message success">
              <CheckCircle size={24} />
              <span>This booking has been completed</span>
            </div>
          )}

          {bookingDetails.isAccepted === "rejected" && (
            <div className="status-message error">
              <XCircle size={24} />
              <span>This booking has been rejected</span>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default MechanicModalNew;
