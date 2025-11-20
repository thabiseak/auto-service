import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import './Dropdown.css';

/**
 * Premium Dropdown Component
 */
const Dropdown = ({
  trigger,
  children,
  align = 'left',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={dropdownRef} className={`dropdown ${className}`}>
      <div
        className="dropdown-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        {trigger}
      </div>

      {isOpen && (
        <div className={`dropdown-menu dropdown-menu--${align} animate-scale-in`}>
          {children}
        </div>
      )}
    </div>
  );
};

Dropdown.Item = ({ children, onClick, icon, className = '' }) => (
  <button
    className={`dropdown-item ${className}`}
    onClick={(e) => {
      onClick?.(e);
    }}
  >
    {icon && <span className="dropdown-item-icon">{icon}</span>}
    <span className="dropdown-item-content">{children}</span>
  </button>
);

Dropdown.Divider = () => <div className="dropdown-divider" />;

Dropdown.propTypes = {
  trigger: PropTypes.node.isRequired,
  children: PropTypes.node.isRequired,
  align: PropTypes.oneOf(['left', 'right', 'center']),
  className: PropTypes.string,
};

Dropdown.Item.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  icon: PropTypes.node,
  className: PropTypes.string,
};

export default Dropdown;
