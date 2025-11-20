import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

/**
 * Premium Sidebar Component
 * Collapsible sidebar with navigation items
 */
const Sidebar = ({ 
  logo, 
  menuItems = [],
  footer,
  collapsed = false,
  onToggle,
  className = '' 
}) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''} ${className}`}>
      {/* Logo Section */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          {logo}
        </div>
        <button 
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l4 4 4-4" />
          </svg>
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div key={index}>
              {item.divider ? (
                <div className="sidebar-divider">
                  {!collapsed && item.label && (
                    <span className="sidebar-divider-label">{item.label}</span>
                  )}
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={`sidebar-item ${isActive(item.path) ? 'sidebar-item--active' : ''}`}
                  title={collapsed ? item.label : ''}
                >
                  <span className="sidebar-item-icon">
                    {IconComponent && <IconComponent />}
                  </span>
                  {!collapsed && (
                    <>
                      <span className="sidebar-item-label">{item.label}</span>
                      {item.badge && (
                        <span className="sidebar-item-badge">{item.badge}</span>
                      )}
                    </>
                  )}
                </Link>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer Section */}
      {footer && (
        <div className="sidebar-footer">
          {footer}
        </div>
      )}
    </div>
  );
};

Sidebar.propTypes = {
  logo: PropTypes.node,
  menuItems: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string,
      icon: PropTypes.node,
      label: PropTypes.string,
      badge: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      divider: PropTypes.bool,
    })
  ),
  footer: PropTypes.node,
  collapsed: PropTypes.bool,
  onToggle: PropTypes.func,
  className: PropTypes.string,
};

export default Sidebar;