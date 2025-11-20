import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './MainLayout.css';

/**
 * Premium Main Layout Component
 * Full-page layout with sidebar and content area
 */
const MainLayout = ({ 
  children, 
  sidebar, 
  navbar,
  className = '' 
}) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`main-layout ${className}`}>
      {/* Sidebar */}
      {sidebar && (
        <aside className={`main-layout-sidebar ${isSidebarOpen ? 'is-open' : ''}`}>
          {React.cloneElement(sidebar, { onToggle: toggleSidebar, isSidebarOpen })}
        </aside>
      )}
      
      {/* Main Content Area */}
      <div className="main-layout-content">
        {/* Top Navbar */}
        {navbar && (
          <header className="main-layout-navbar">
            {React.cloneElement(navbar, { onToggleSidebar: toggleSidebar })}
          </header>
        )}
        
        {/* Page Content */}
        <main className="main-layout-main">
          {children}
        </main>
      </div>
    </div>
  );
};

MainLayout.propTypes = {
  children: PropTypes.node.isRequired,
  sidebar: PropTypes.node,
  navbar: PropTypes.node,
  className: PropTypes.string,
};

export default MainLayout;