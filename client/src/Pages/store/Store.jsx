import { useEffect, useState } from "react";
import "./Store.css";
import { useAuth } from "../../context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";
import { ShoppingCart, Package, Search, Filter, Plus, Minus, Tag, Box, AlertCircle } from "lucide-react";
import MainLayout from "../../components/layout/MainLayout";

const Store = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isScrolled, setIsScrolled] = useState(false);
  const { setAddedItem, user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const fetchParts = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/inventory");
        const fetchedParts = response.data.map((part) => ({
          _id: part._id,
          itemCode: part.partCode,
          itemName: part.partName,
          itemPrice: part.price,
          itemQuantity: part.quantity,
          description: part.description,
          itemImage: `http://localhost:3000${part.partImage}`,
        }));

        const itemsMap = new Map();
        [...items, ...fetchedParts].forEach((item) => {
          itemsMap.set(item.itemCode, item);
        });

        const uniqueItems = Array.from(itemsMap.values());
        setItems(uniqueItems);
        setFilteredItems(uniqueItems);
      } catch (error) {
        console.error("Error fetching inventory parts:", error);
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to load inventory items",
        });
      }
    };

    fetchParts();
  }, []);

  useEffect(() => {
    let filtered = items;

    if (searchQuery) {
      filtered = filtered.filter(
        (item) =>
          item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.itemCode.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) =>
        item.itemName.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  }, [searchQuery, selectedCategory, items]); 


  const handleAdd = (part) => {
    if (part.itemQuantity === 0) {
      Swal.fire({
        icon: "warning",
        title: "Out of Stock",
        text: "This item is currently unavailable",
      });
      return;
    }

    const updatedItem = items.map((p) => {
      if (p._id === part._id) {
        return { ...p, itemQuantity: Math.max(p.itemQuantity - 1, 0) };
      }
      return p;
    });

    setItems(updatedItem);
    setAddedItem(part.itemCode);

    Swal.fire({
      position: "top-end",
      icon: "success",
      title: "Item added to cart!",
      showConfirmButton: false,
      timer: 1500,
      toast: true,
    });
  };

  const navbarContent = (
    <header className={`premium-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        <div className="logo-section">
          <img src="/src/assets/photos/logo.png" alt="GearUp Logo" className="header-logo" />
        </div>

        <nav className="premium-nav">
          <a href="/home" className="nav-link">Home</a>
          {user && <a href="/bookings" className="nav-link">Bookings</a>}
          {user && <a href="/contact" className="nav-link">Contact</a>}
          <a href="/servicepage" className="nav-link">Services</a>
          <a href="/offerpage" className="nav-link">Offers</a>
          <a href="/store" className="nav-link active">Store</a>
        </nav>

        <div className="header-actions">
          {user && (
            <button className="notification-icon-btn">
              <span className="notification-badge">3</span>
              🔔
            </button>
          )}
          {user ? (
            <button className="logout-btn primary-btn">LOGOUT</button>
          ) : (
            <button className="primary-btn">SIGN UP</button>
          )}
        </div>
      </div>
    </header>
  );

  return (
    <MainLayout navbar={navbarContent}>
      <div className="store-page-modern">
        {/* Background Elements */}
        <div className="store-bg-elements">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>

        {/* Hero Section */}
        <section className="store-hero">
          <div className="store-hero-content">
            <div className="hero-badge">
              <Package size={16} />
              <span>Premium Auto Parts</span>
            </div>
            <h1 className="hero-title">
              GearUp <span className="title-gradient">Store</span>
            </h1>
            <p className="hero-subtitle">
              Quality automotive parts and accessories for your vehicle
            </p>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="store-filters">
          <div className="filters-container">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search parts by name or code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="category-filters">
              <button
                className={`filter-btn ${selectedCategory === "all" ? "active" : ""}`}
                onClick={() => setSelectedCategory("all")}
              >
                <Box size={18} />
                All Parts
              </button>
              <button
                className={`filter-btn ${selectedCategory === "engine" ? "active" : ""}`}
                onClick={() => setSelectedCategory("engine")}
              >
                Engine
              </button>
              <button
                className={`filter-btn ${selectedCategory === "brake" ? "active" : ""}`}
                onClick={() => setSelectedCategory("brake")}
              >
                Brake
              </button>
              <button
                className={`filter-btn ${selectedCategory === "tire" ? "active" : ""}`}
                onClick={() => setSelectedCategory("tire")}
              >
                Tires
              </button>
              <button
                className={`filter-btn ${selectedCategory === "filter" ? "active" : ""}`}
                onClick={() => setSelectedCategory("filter")}
              >
                Filters
              </button>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="store-products">
          <div className="products-container">
            <div className="products-header">
              <h2>Available Parts</h2>
              <p className="products-count">{filteredItems.length} items found</p>
            </div>

            {filteredItems.length === 0 ? (
              <div className="no-results">
                <AlertCircle size={48} />
                <h3>No items found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </div>
            ) : (
              <div className="products-grid">
                {filteredItems.map((part) => (
                  <div key={part._id} className="product-card">
                    <div className="product-image-wrapper">
                      <img src={part.itemImage} alt={part.itemName} className="product-image" />
                      {part.itemQuantity === 0 && (
                        <div className="out-of-stock-overlay">
                          <span>Out of Stock</span>
                        </div>
                      )}
                      {part.itemQuantity > 0 && part.itemQuantity < 10 && (
                        <div className="low-stock-badge">
                          <AlertCircle size={14} />
                          Low Stock
                        </div>
                      )}
                    </div>

                    <div className="product-details">
                      <div className="product-header">
                        <h3 className="product-name">{part.itemName}</h3>
                        <div className="product-code">
                          <Tag size={14} />
                          {part.itemCode}
                        </div>
                      </div>

                      {part.description && (
                        <p className="product-description">{part.description}</p>
                      )}

                      <div className="product-meta">
                        <div className="product-quantity">
                          <Package size={16} />
                          <span>
                            {part.itemQuantity === 0
                              ? "Out of Stock"
                              : `${part.itemQuantity} pcs available`}
                          </span>
                        </div>
                        <div className="product-price">
                          <span className="price-label">Price:</span>
                          <span className="price-value">Rs. {part.itemPrice}</span>
                        </div>
                      </div>

                      <button
                        className={`add-to-cart-btn ${part.itemQuantity === 0 ? "disabled" : ""}`}
                        onClick={() => handleAdd(part)}
                        disabled={part.itemQuantity === 0}
                      >
                        <ShoppingCart size={18} />
                        {part.itemQuantity === 0 ? "Out of Stock" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};


export default Store;
