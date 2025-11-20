import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Dropdown, Avatar, Badge } from '../ui';
import './Navbar.css';

/**
 * Premium Top Navbar Component
 */
const Navbar = ({ 
  title,
  breadcrumbs,
  user,
  notifications = [],
  searchEnabled = false,
  onSearch,
  onMenuToggle,
  className = '' 
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <nav className={`navbar ${className}`}>
      <div className="navbar-container">
        {/* Left Section */}
        <div className="navbar-left">
          {/* Mobile Menu Toggle */}
          <button 
            className="navbar-menu-toggle"
            onClick={onMenuToggle}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>

          {/* Title or Breadcrumbs */}
          {breadcrumbs ? (
            <div className="navbar-breadcrumbs">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span className="navbar-breadcrumb-separator">/</span>}
                  <span className={`navbar-breadcrumb ${index === breadcrumbs.length - 1 ? 'navbar-breadcrumb--active' : ''}`}>
                    {crumb}
                  </span>
                </React.Fragment>
              ))}
            </div>
          ) : title ? (
            <h1 className="navbar-title">{title}</h1>
          ) : null}
        </div>

        {/* Center Section - Search */}
        {searchEnabled && (
          <form className="navbar-search" onSubmit={handleSearch}>
            <svg className="navbar-search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="9" r="7" />
              <path d="M14 14l5 5" />
            </svg>
            <input
              type="search"
              className="navbar-search-input"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <kbd className="navbar-search-kbd">⌘K</kbd>
          </form>
        )}

        {/* Right Section */}
        <div className="navbar-right">
          {/* Notifications */}
          {notifications.length > 0 && (
            <Dropdown
              trigger={
                <button className="navbar-icon-button" aria-label="Notifications">
                  <div className="navbar-icon-button-wrapper">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10 2a6 6 0 016 6v3.586l.707.707A1 1 0 0116 14H4a1 1 0 01-.707-1.707L4 11.586V8a6 6 0 016-6z" />
                      <path d="M9 17a1 1 0 001 1 1 1 0 001-1" />
                    </svg>
                    {notifications.some(n => !n.read) && (
                      <span className="navbar-notification-badge" />
                    )}
                  </div>
                </button>
              }
              align="right"
            >
              <div className="-notifications">
                <div className="navbar-notifications-header">
                  <h3>Notifications</h3>
                  <Badge variant="primary" size="sm">{notifications.filter(n => !n.read).length} new</Badge>
                </div>
                <div className="navbar-notifications-list">
                  {notifications.slice(0, 5).map((notification, index) => (
                    <div key={index} className={`navbar-notification-item ${!notification.read ? 'navbar-notification-item--unread' : ''}`}>
                      <p className="navbar-notification-title">{notification.title}</p>
                      <p className="navbar-notification-time">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <button className="navbar-notifications-footer">View all notifications</button>
              </div>
            </Dropdown>
          )}

          {/* User Menu */}
          {user && (
            <Dropdown
              trigger={
                <button className="navbar-user-button">
                  <Avatar 
                    src={user.avatar} 
                    name={user.name} 
                    size="sm"
                    status={user.status}
                  />
                  <div className="navbar-user-info">
                    <span className="navbar-user-name">{user.name}</span>
                    <span className="navbar-user-role">{user.role}</span>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 6l4 4 4-4" />
                  </svg>
                </button>
              }
              align="right"
            >
              <Dropdown.Item 
                icon={
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 2a4 4 0 100 8 4 4 0 000-8zM2 14a6 6 0 0112 0" />
                  </svg>
                }
              >
                Profile
              </Dropdown.Item>
              <Dropdown.Item 
                icon={
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="8" cy="8" r="3" />
                    <path d="M8 1v2M8 13v2M15 8h-2M3 8H1M13.071 2.929l-1.414 1.414M4.343 11.657L2.929 13.07M13.071 13.071l-1.414-1.414M4.343 4.343L2.929 2.93" />
                  </svg>
                }
              >
                Settings
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item 
                icon={
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 14H3a1 1 0 01-1-1V3a1 1 0 011-1h3M11 11l3-3-3-3M14 8H6" />
                  </svg>
                }
              >
                Logout
              </Dropdown.Item>
            </Dropdown>
          )}
        </div>
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  title: PropTypes.string,
  breadcrumbs: PropTypes.arrayOf(PropTypes.string),
  user: PropTypes.shape({
    name: PropTypes.string,
    role: PropTypes.string,
    avatar: PropTypes.string,
    status: PropTypes.string,
  }),
  notifications: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      time: PropTypes.string,
      read: PropTypes.bool,
    })
  ),
  searchEnabled: PropTypes.bool,
  onSearch: PropTypes.func,
  onMenuToggle: PropTypes.func,
  className: PropTypes.string,
};

export default Navbar;
