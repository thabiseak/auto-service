import { useState } from "react";
import Swal from "sweetalert2";
import { 
  Store,
  Package,
  Plus,
  Minus,
  Edit,
  Trash2,
  Search,
  Filter,
  LayoutDashboard,
  ClipboardList,
  Users,
  Wrench,
  Settings,
  DollarSign,
  ShoppingCart,
  AlertCircle
} from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";
import Sidebar from "../../components/layout/Sidebar";
import Navbar from "../../components/layout/Navbar";
import { Card, Button, Badge, Input, Modal, Alert } from "../../components/ui";
import "./AStoreNew.css";

const AStoreNew = () => {
  const [parts, setParts] = useState([
    {
      id: 1,
      name: "BEARING",
      qty: 20,
      unitPrice: 2300,
      brand: "Nachi",
      model: null,
      warranty: "No Warranty",
      category: "Engine Parts",
      lowStock: false
    },
    {
      id: 2,
      name: "STEERING",
      qty: 20,
      unitPrice: 1200,
      brand: "Zodix",
      model: "Hybrid",
      warranty: "1 Year",
      category: "Steering",
      lowStock: false
    },
    {
      id: 3,
      name: "ENGINE",
      qty: 20,
      unitPrice: 12000,
      brand: "Nachi",
      model: null,
      warranty: "2 Years",
      category: "Engine Parts",
      lowStock: false
    },
    {
      id: 4,
      name: "BATTERY",
      qty: 8,
      unitPrice: 1800,
      brand: "EXIDE",
      model: null,
      warranty: "3 Years",
      category: "Electrical",
      lowStock: true
    },
    {
      id: 5,
      name: "HEADLIGHT",
      qty: 15,
      unitPrice: 2500,
      brand: "EXIDE",
      model: null,
      warranty: "1 Year",
      category: "Electrical",
      lowStock: false
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);

  // Sidebar menu items for admin
  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: ClipboardList, label: "Manage Bookings", path: "/admin/managebooking" },
    { icon: Users, label: "Users", path: "/admin/users" },
    { icon: Wrench, label: "Mechanics", path: "/admin/mechanics" },
    { icon: Store, label: "Inventory", path: "/admin/inventory", active: true },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
  ];

  const sidebarContent = <Sidebar menuItems={sidebarItems} />;

  const navbarContent = (
    <Navbar
      breadcrumbs={[
        { label: "Admin", path: "/admin/dashboard" },
        { label: "Inventory" }
      ]}
    />
  );

  const handleQuantityChange = (id, increment) => {
    setParts(parts.map(part => {
      if (part.id === id) {
        const newQty = increment ? part.qty + 1 : Math.max(0, part.qty - 1);
        return { 
          ...part, 
          qty: newQty,
          lowStock: newQty < 10
        };
      }
      return part;
    }));
  };

  const handleUpdatePrice = (id) => {
    const part = parts.find(p => p.id === id);
    Swal.fire({
      title: 'Update Price',
      input: 'number',
      inputLabel: 'New Price',
      inputValue: part.unitPrice,
      showCancelButton: true,
      confirmButtonText: 'Update',
      inputValidator: (value) => {
        if (!value || value <= 0) {
          return 'Please enter a valid price!';
        }
      }
    }).then((result) => {
      if (result.isConfirmed) {
        setParts(parts.map(p => 
          p.id === id ? { ...p, unitPrice: parseInt(result.value) } : p
        ));
        Swal.fire('Updated!', 'Price has been updated.', 'success');
      }
    });
  };

  const handleDeleteItem = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        setParts(parts.filter(p => p.id !== id));
        Swal.fire('Deleted!', 'Item has been deleted.', 'success');
      }
    });
  };

  const filteredParts = parts.filter(part => {
    const matchesSearch = part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          part.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === "all" || part.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const stats = {
    totalItems: parts.length,
    totalValue: parts.reduce((sum, part) => sum + (part.qty * part.unitPrice), 0),
    lowStock: parts.filter(p => p.lowStock).length,
    categories: [...new Set(parts.map(p => p.category))].length
  };

  return (
    <MainLayout sidebar={sidebarContent} navbar={navbarContent}>
      <div className="inventory-premium">
        {/* Header */}
        <div className="inventory-header">
          <div>
            <Badge variant="primary" size="lg">
              <Store size={16} />
              Inventory Management
            </Badge>
            <h1 className="inventory-title">Parts Inventory</h1>
            <p className="inventory-subtitle">
              Manage your spare parts and supplies inventory
            </p>
          </div>
          <Button variant="primary" size="lg" onClick={() => setShowAddModal(true)}>
            <Plus size={20} />
            Add New Part
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper primary">
                  <Package size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Total Items</div>
                  <div className="stat-value">{stats.totalItems}</div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper success">
                  <DollarSign size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Total Value</div>
                  <div className="stat-value">₹{stats.totalValue.toLocaleString()}</div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card variant="elevated" className="stat-card warning">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper warning">
                  <AlertCircle size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Low Stock Items</div>
                  <div className="stat-value">{stats.lowStock}</div>
                </div>
              </div>
            </Card.Body>
          </Card>

          <Card variant="elevated" className="stat-card">
            <Card.Body>
              <div className="stat-content">
                <div className="stat-icon-wrapper accent">
                  <ShoppingCart size={24} />
                </div>
                <div className="stat-details">
                  <div className="stat-label">Categories</div>
                  <div className="stat-value">{stats.categories}</div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>

        {/* Filters */}
        <Card variant="elevated" className="filters-card">
          <Card.Body>
            <div className="filters-content">
              <Input
                leftIcon={Search}
                placeholder="Search by name or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select 
                className="category-select"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="Engine Parts">Engine Parts</option>
                <option value="Steering">Steering</option>
                <option value="Electrical">Electrical</option>
              </select>
            </div>
          </Card.Body>
        </Card>

        {/* Parts Grid */}
        <div className="parts-grid">
          {filteredParts.map((part) => (
            <Card key={part.id} variant="elevated" className="part-card">
              <Card.Body>
                <div className="part-card-content">
                  {/* Header */}
                  <div className="part-header">
                    <div className="part-icon">
                      <Package size={32} />
                    </div>
                    {part.lowStock && (
                      <Badge variant="warning" size="sm">
                        <AlertCircle size={12} />
                        Low Stock
                      </Badge>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="part-name">{part.name}</h3>
                  
                  {/* Details */}
                  <div className="part-details">
                    <div className="detail-row">
                      <span className="detail-label">Brand:</span>
                      <span className="detail-value">{part.brand}</span>
                    </div>
                    {part.model && (
                      <div className="detail-row">
                        <span className="detail-label">Model:</span>
                        <span className="detail-value">{part.model}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">Category:</span>
                      <Badge variant="info" size="sm">{part.category}</Badge>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Warranty:</span>
                      <span className="detail-value">{part.warranty}</span>
                    </div>
                  </div>

                  {/* Price and Quantity */}
                  <div className="part-metrics">
                    <div className="metric">
                      <span className="metric-label">Unit Price</span>
                      <span className="metric-value">₹{part.unitPrice.toLocaleString()}</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Stock</span>
                      <span className={`metric-value ${part.lowStock ? 'low' : ''}`}>
                        {part.qty} pcs
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="quantity-controls">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuantityChange(part.id, false)}
                      disabled={part.qty === 0}
                    >
                      <Minus size={16} />
                    </Button>
                    <span className="quantity-display">{part.qty}</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleQuantityChange(part.id, true)}
                    >
                      <Plus size={16} />
                    </Button>
                  </div>

                  {/* Actions */}
                  <div className="part-actions">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      fullWidth
                      onClick={() => handleUpdatePrice(part.id)}
                    >
                      <Edit size={16} />
                      Update Price
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      fullWidth
                      onClick={() => handleDeleteItem(part.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>

        {filteredParts.length === 0 && (
          <Card variant="elevated" className="empty-card">
            <Card.Body>
              <div className="empty-state">
                <Package size={48} className="empty-icon" />
                <h3 className="empty-title">No Parts Found</h3>
                <p className="empty-description">
                  {searchTerm || filterCategory !== "all"
                    ? "Try adjusting your search or filter criteria."
                    : "Start by adding your first inventory item."}
                </p>
                <Button variant="primary" size="lg" onClick={() => setShowAddModal(true)}>
                  <Plus size={20} />
                  Add First Part
                </Button>
              </div>
            </Card.Body>
          </Card>
        )}
      </div>
    </MainLayout>
  );
};

export default AStoreNew;
