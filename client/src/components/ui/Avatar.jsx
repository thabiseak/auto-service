import React from 'react';
import PropTypes from 'prop-types';
import './Avatar.css';

/**
 * Premium Avatar Component
 * Sizes: xs, sm, md, lg, xl, 2xl
 */
const Avatar = ({
  src,
  alt = 'Avatar',
  name,
  size = 'md',
  variant = 'circle',
  status,
  className = '',
  ...props
}) => {
  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const avatarClasses = [
    'avatar',
    `avatar--${size}`,
    `avatar--${variant}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={avatarClasses} {...props}>
      {src ? (
        <img src={src} alt={alt} className="avatar-image" />
      ) : (
        <span className="avatar-initials">{getInitials(name)}</span>
      )}
      
      {status && (
        <span className={`avatar-status avatar-status--${status}`} />
      )}
    </div>
  );
};

Avatar.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
  name: PropTypes.string,
  size: PropTypes.oneOf(['xs', 'sm', 'md', 'lg', 'xl', '2xl']),
  variant: PropTypes.oneOf(['circle', 'rounded', 'square']),
  status: PropTypes.oneOf(['online', 'offline', 'away', 'busy']),
  className: PropTypes.string,
};

export default Avatar;
