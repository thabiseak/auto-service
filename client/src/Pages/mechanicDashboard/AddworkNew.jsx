import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { 
  Home,
  Package,
  Hash,
  DollarSign,
  FileText,
  Plus,
  Eye,
  Trash2,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { Card, Button, Input, Alert, Loading, Badge } from "../../components/ui";
import "./AddworkNew.css";

const AddworkNew = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    partCode: "",
    warranty: "",
    qty: "",
    unitAmount: "",
    description: ""
  });

  const [workItems, setWorkItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [lookupError, setLookupError] = useState(null);

  const sidebarItems = [
    { icon: Home, label: "Dashboard", path: "/mdashboard" },
    { icon: Package, label: "Add Work", path: "/addwork", active: true }
  ];

  const sidebarContent = <Sidebar menuItems={sidebarItems} />;

  const navbarContent = (
    <Navbar
      breadcrumbs={[
        { label: "Mechanic", path: "/mdashboard" },
        { label: "Add Work" }
      ]}
    />
  );

  useEffect(() => {
    const savedWorkItems = localStorage.getItem("workItems");
    if (savedWorkItems) {
      try {
        setWorkItems(JSON.parse(savedWorkItems));
      } catch (error) {
        console.error("Error parsing work items:", error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("workItems", JSON.stringify(workItems));
  }, [workItems]);

  const handlePartCodeChange = async (e) => {
    const partCode = e.target.value;
    setFormData({ ...formData, partCode });
    setLookupError(null);

    if (partCode.trim().length >= 3) {
      try {
        setLookupLoading(true);
        const response = await axios.get(
          `http://localhost:3000/api/inventory/partcode/${partCode}`
        );

        if (response.data) {
          setFormData(prev => ({
            ...prev,
            unitAmount: response.data.price || "",
            description: response.data.description || "",
            warranty: response.data.partName || ""
          }));
          setSuccess("Part details loaded successfully!");
          setTimeout(() => setSuccess(null), 3000);
        }
      } catch (error) {
        console.error("Error fetching part details:", error);
        setLookupError("Part not found. Please check the part code.");
      } finally {
        setLookupLoading(false);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.partCode || !formData.warranty || !formData.qty || !formData.unitAmount) {
      setError("Please fill in all required fields");
      return;
    }

    if (Number(formData.qty) <= 0 || Number(formData.unitAmount) <= 0) {
      setError("Quantity and unit amount must be greater than 0");
      return;
    }

    const newWorkItem = {
      partCode: formData.partCode,
      description: formData.description,
      warranty: formData.warranty,
      qty: Number(formData.qty),
      unitAmount: Number(formData.unitAmount),
      total: Number(formData.qty) * Number(formData.unitAmount)
    };

    setWorkItems([...workItems, newWorkItem]);
    setFormData({
      partCode: "",
      warranty: "",
      qty: "",
      unitAmount: "",
      description: ""
    });
    setSuccess("Work item added successfully!");
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleRemoveItem = (index) => {
    setWorkItems(workItems.filter((_, i) => i !== index));
  };

  const handleNavigateToInvoice = () => {
    if (workItems.length === 0) {
      setError("Please add at least one work item before viewing invoice");
      return;
    }
    navigate("/invoice");
  };

  const navigateToHome = () => {
    localStorage.removeItem("bookingId");
    localStorage.removeItem("workItems");
    navigate("/mdashboard");
  };

  const calculateTotal = () => {
    return workItems.reduce((sum, item) => sum + item.total, 0);
  };

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      <div className="addwork-premium">
        {/* Header */}
        <div className="addwork-header">
          <div>
            <Badge variant="primary" size="lg">
              <Package size={16} />
              Add Work Item
            </Badge>
            <h1 className="addwork-title">Create Work Entry</h1>
            <p className="addwork-subtitle">
              Add parts and services to generate invoice
            </p>
          </div>
          <Button variant="outline" size="lg" onClick={navigateToHome}>
            <Home size={20} />
            Dashboard
          </Button>
        </div>

        {/* Alerts */}
        {error && (
          <Alert variant="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert variant="success" onClose={() => setSuccess(null)}>
            {success}
          </Alert>
        )}
        {lookupError && (
          <Alert variant="warning" onClose={() => setLookupError(null)}>
            {lookupError}
          </Alert>
        )}

        <div className="addwork-grid">
          {/* Form Section */}
          <Card variant="elevated" className="form-card">
            <Card.Header>
              <h2 className="form-title">Part Details</h2>
            </Card.Header>
            <Card.Body>
              <form onSubmit={handleSubmit} className="addwork-form">
                <div className="form-section">
                  <h3 className="section-title">
                    <Hash size={18} />
                    Part Selection
                  </h3>
                  
                  <Input
                    label="Part Code *"
                    name="partCode"
                    value={formData.partCode}
                    onChange={handlePartCodeChange}
                    placeholder="Enter part code"
                    icon={Hash}
                    required
                  />

                  {lookupLoading && (
                    <div className="lookup-loading">
                      <Loading size="sm" text="Looking up part..." />
                    </div>
                  )}

                  <Input
                    label="Part Name *"
                    name="warranty"
                    value={formData.warranty}
                    onChange={handleChange}
                    placeholder="Part name"
                    icon={Package}
                    required
                    disabled={lookupLoading}
                  />
                </div>

                <div className="form-section">
                  <h3 className="section-title">
                    <DollarSign size={18} />
                    Quantity & Pricing
                  </h3>
                  
                  <div className="form-row">
                    <Input
                      label="Quantity *"
                      name="qty"
                      type="number"
                      value={formData.qty}
                      onChange={handleChange}
                      placeholder="0"
                      min="1"
                      required
                    />

                    <Input
                      label="Unit Amount *"
                      name="unitAmount"
                      type="number"
                      value={formData.unitAmount}
                      onChange={handleChange}
                      placeholder="0.00"
                      step="0.01"
                      min="0"
                      icon={DollarSign}
                      required
                      disabled={lookupLoading}
                    />
                  </div>

                  {formData.qty && formData.unitAmount && (
                    <div className="total-preview">
                      <span>Total Amount:</span>
                      <span className="total-value">
                        Rs. {(Number(formData.qty) * Number(formData.unitAmount)).toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="form-section">
                  <h3 className="section-title">
                    <FileText size={18} />
                    Description
                  </h3>
                  
                  <div className="form-group">
                    <label className="form-label">Additional Details</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Enter part description or notes"
                      className="form-textarea"
                      rows="4"
                      disabled={lookupLoading}
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    disabled={lookupLoading}
                  >
                    <Plus size={20} />
                    Add to Bill
                  </Button>
                </div>
              </form>
            </Card.Body>
          </Card>

          {/* Work Items List */}
          <Card variant="elevated" className="items-card">
            <Card.Header>
              <div className="items-header">
                <div>
                  <h2 className="form-title">Work Items</h2>
                  <p className="items-count">{workItems.length} items added</p>
                </div>
                <Button
                  variant="success"
                  size="lg"
                  onClick={handleNavigateToInvoice}
                  disabled={workItems.length === 0}
                >
                  <Eye size={20} />
                  View Invoice
                </Button>
              </div>
            </Card.Header>
            <Card.Body>
              {workItems.length === 0 ? (
                <div className="empty-items">
                  <Package size={48} className="empty-icon" />
                  <h3>No items added yet</h3>
                  <p>Add work items using the form to generate an invoice</p>
                </div>
              ) : (
                <>
                  <div className="items-list">
                    {workItems.map((item, index) => (
                      <div key={index} className="work-item">
                        <div className="item-header">
                          <div className="item-main">
                            <Badge variant="primary" size="sm">
                              {item.partCode}
                            </Badge>
                            <h4 className="item-name">{item.warranty}</h4>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(index)}
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                        
                        {item.description && (
                          <p className="item-description">{item.description}</p>
                        )}
                        
                        <div className="item-details">
                          <div className="detail-item">
                            <span className="detail-label">Quantity:</span>
                            <span className="detail-value">{item.qty}</span>
                          </div>
                          <div className="detail-item">
                            <span className="detail-label">Unit Price:</span>
                            <span className="detail-value">Rs. {item.unitAmount.toFixed(2)}</span>
                          </div>
                          <div className="detail-item total">
                            <span className="detail-label">Total:</span>
                            <span className="detail-value">Rs. {item.total.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="items-summary">
                    <div className="summary-row">
                      <span className="summary-label">Total Items:</span>
                      <span className="summary-value">{workItems.length}</span>
                    </div>
                    <div className="summary-row grand-total">
                      <span className="summary-label">Grand Total:</span>
                      <span className="summary-value">Rs. {calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}
            </Card.Body>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default AddworkNew;
