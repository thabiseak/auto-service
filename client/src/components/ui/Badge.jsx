import React from 'prop-types';
import PropTypes from 'prop-types';
import './Badge.css';

/**
 * Premium Badge Component
 * Variants: primary, secondary, success, warning, error, info, neutral
 * Sizes: sm, md, lg
 */
const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  pill = false,
  className = '',
  ...props
}) => {
  const badgeClasses = [
    'badge',
    `badge--${variant}`,
    `badge--${size}`,
    dot ? 'badge--dot' : '',
    pill ? 'badge--pill' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <span className={badgeClasses} {...props}>
      {dot && <span className="badge-dot" />}
      {children}
    </span>
  );
};

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'warning', 'error', 'info', 'neutral']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  dot: PropTypes.bool,
  pill: PropTypes.bool,
  className: PropTypes.string,
};

export default Badge;
