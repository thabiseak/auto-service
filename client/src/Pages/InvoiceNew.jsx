import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { 
  FileText, 
  Download, 
  Printer, 
  Calendar, 
  DollarSign,
  Home,
  BookOpen,
  ClipboardList,
  Wrench,
  Store,
  Mail,
  Trash2,
  Plus,
  CheckCircle,
  Building
} from "lucide-react";
import MainLayout from "../components/layout/MainLayout";
import Sidebar from "../components/layout/Sidebar";
import PremiumNavbar from "../components/PremiumNavbar";
import { Card, Button, Badge, Table, Alert } from "../components/ui";
import "./InvoiceNew.css";

const InvoiceNew = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const printRef = useRef();

  const [workItems, setWorkItems] = useState(() => {
    const savedItems = localStorage.getItem("workItems");
    return savedItems ? JSON.parse(savedItems) : [];
  });

  const [netTotal, setNetTotal] = useState(0);
  const [taxAmount, setTaxAmount] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const TAX_RATE = 0.18; // 18% tax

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
        { label: "Invoice" }
      ]}
    />
  );

  useEffect(() => {
    localStorage.setItem("workItems", JSON.stringify(workItems));
  }, [workItems]);

  useEffect(() => {
    const total = workItems.reduce(
      (acc, item) => acc + Number(item.total || 0),
      0
    );
    setSubtotal(total);
    const tax = total * TAX_RATE;
    setTaxAmount(tax);
    setNetTotal(total + tax);
  }, [workItems]);

  const handleRemove = (index) => {
    const updatedWorkItems = workItems.filter((item, i) => i !== index);
    setWorkItems(updatedWorkItems);
  };

  const handleCreateBill = async () => {
    if (!bookingId || bookingId === "") {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Booking ID is missing!",
        confirmButtonText: "OK",
      });
      return;
    }

    setLoading(true);

    try {
      const sanitizedWorkItems = workItems.map((item) => ({
        warranty: item.warranty,
        qty: item.qty,
        price: item.price,
        unitAmount: item.unitAmount,
        total: item.total,
        description: item.description,
        partCode: item.partCode,
      }));

      const billData = {
        bookingId: bookingId,
        workItems: sanitizedWorkItems,
        subtotal: subtotal,
        taxAmount: taxAmount,
        netTotal: netTotal,
        createdAt: new Date().toISOString(),
      };

      const response = await axios.post(
        `http://localhost:3000/api/addBill/${bookingId}`,
        billData
      );

      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: "Success!",
          text: "Invoice created successfully!",
          confirmButtonText: "OK",
        });
        navigate("/bookingdashboard");
      }
    } catch (error) {
      console.error("Bill creation error:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to create invoice. Please try again.",
        confirmButtonText: "OK",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    Swal.fire({
      icon: "info",
      title: "Download",
      text: "PDF download feature coming soon!",
      confirmButtonText: "OK",
    });
  };

  // Table columns for work items
  const columns = [
    {
      key: "description",
      label: "Description",
      render: (item) => (
        <div className="description-cell">
          <div className="description-text">{item.description || "N/A"}</div>
          {item.partCode && (
            <div className="part-code">Part: {item.partCode}</div>
          )}
        </div>
      ),
    },
    {
      key: "warranty",
      label: "Warranty",
      render: (item) => (
        <Badge variant="info" size="sm">
          {item.warranty || "N/A"}
        </Badge>
      ),
    },
    {
      key: "qty",
      label: "Qty",
      render: (item) => <span className="qty-cell">{item.qty ?? "N/A"}</span>,
    },
    {
      key: "unitAmount",
      label: "Unit Price",
      render: (item) => (
        <span className="amount-cell">
          ₹{Number(item.unitAmount || 0).toFixed(2)}
        </span>
      ),
    },
    {
      key: "total",
      label: "Total",
      render: (item) => (
        <span className="total-cell">
          ₹{Number(item.total || 0).toFixed(2)}
        </span>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (item, index) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleRemove(index)}
          className="remove-btn"
        >
          <Trash2 size={16} />
        </Button>
      ),
    },
  ];

  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      <div className="invoice-premium" ref={printRef}>
        {/* Header */}
        <div className="invoice-header-section">
          <div className="header-content">
            <Badge variant="primary" size="lg">
              <FileText size={16} />
              Invoice
            </Badge>
            <h1 className="invoice-title">Service Invoice</h1>
            <p className="invoice-subtitle">
              Detailed breakdown of services and charges
            </p>
          </div>

          <div className="header-actions no-print">
            <Button variant="outline" size="lg" onClick={handlePrint}>
              <Printer size={20} />
              Print
            </Button>
            <Button variant="outline" size="lg" onClick={handleDownload}>
              <Download size={20} />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Invoice Details Card */}
        <Card variant="elevated" className="invoice-card">
          <Card.Body>
            {/* Company Header */}
            <div className="invoice-company-header">
              <div className="company-info">
                <div className="company-logo">
                  <Building size={32} />
                </div>
                <div>
                  <h2 className="company-name">GearUp Auto Service</h2>
                  <p className="company-tagline">Premium Vehicle Care Center</p>
                </div>
              </div>
              <div className="invoice-meta">
                <div className="meta-item">
                  <span className="meta-label">Invoice #:</span>
                  <Badge variant="primary" size="lg">
                    {bookingId || "N/A"}
                  </Badge>
                </div>
                <div className="meta-item">
                  <Calendar size={16} />
                  <span className="meta-value">{currentDate}</span>
                </div>
              </div>
            </div>

            <div className="invoice-divider"></div>

            {/* Work Items Table */}
            <div className="invoice-table-section">
              <h3 className="section-title">Service Details</h3>
              {workItems.length === 0 ? (
                <Alert variant="info">
                  No work items added yet. Add items to generate the invoice.
                </Alert>
              ) : (
                <Table columns={columns} data={workItems} hover />
              )}
            </div>

            <div className="invoice-divider"></div>

            {/* Totals Section */}
            <div className="invoice-totals">
              <div className="totals-grid">
                <div className="total-row">
                  <span className="total-label">Subtotal:</span>
                  <span className="total-value">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span className="total-label">Tax (18%):</span>
                  <span className="total-value">₹{taxAmount.toFixed(2)}</span>
                </div>
                <div className="total-row grand-total">
                  <span className="total-label">Grand Total:</span>
                  <span className="total-value">₹{netTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </Card.Body>

          <Card.Footer>
            <div className="invoice-footer-actions no-print">
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/bookingdashboard")}
              >
                Back to Bookings
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={handleCreateBill}
                loading={loading}
              >
                <CheckCircle size={20} />
                {loading ? "Submitting..." : "Submit Invoice"}
              </Button>
            </div>
          </Card.Footer>
        </Card>

        {/* Payment Status Card */}
        <Card variant="glass" className="payment-status-card no-print">
          <Card.Body>
            <div className="payment-status-content">
              <div className="status-icon success">
                <CheckCircle size={32} />
              </div>
              <div className="status-info">
                <h3 className="status-title">Payment Status</h3>
                <p className="status-description">
                  This invoice has been paid in full. Thank you for your business!
                </p>
                <Badge variant="success" size="lg">
                  <CheckCircle size={14} />
                  Paid
                </Badge>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>
    </MainLayout>
  );
};

export default InvoiceNew;
