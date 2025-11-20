import React from 'react';
import PropTypes from 'prop-types';
import './Loading.css';

/**
 * Premium Loading Components
 */

// Spinner Loading
export const Spinner = ({ size = 'md', variant = 'primary', className = '' }) => {
  const spinnerClasses = [
    'spinner',
    `spinner--${size}`,
    `spinner--${variant}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={spinnerClasses}>
      <div className="spinner-circle" />
    </div>
  );
};

Spinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl']),
  variant: PropTypes.oneOf(['primary', 'secondary', 'white']),
  className: PropTypes.string,
};

// Dots Loading
export const DotsLoading = ({ size = 'md', className = '' }) => {
  const dotsClasses = [`dots-loading`, `dots-loading--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={dotsClasses}>
      <div className="dots-loading-dot" />
      <div className="dots-loading-dot" />
      <div className="dots-loading-dot" />
    </div>
  );
};

DotsLoading.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
};

// Progress Bar
export const ProgressBar = ({ 
  value = 0, 
  max = 100, 
  variant = 'primary',
  showLabel = false,
  className = '' 
}) => {
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div className={`progress-bar ${className}`}>
      <div 
        className={`progress-bar-fill progress-bar-fill--${variant}`}
        style={{ width: `${percentage}%` }}
      >
        {showLabel && <span className="progress-bar-label">{Math.round(percentage)}%</span>}
      </div>
    </div>
  );
};

ProgressBar.propTypes = {
  value: PropTypes.number,
  max: PropTypes.number,
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'warning', 'error']),
  showLabel: PropTypes.bool,
  className: PropTypes.string,
};

// Skeleton Loading
export const Skeleton = ({ 
  width = '100%', 
  height = '1rem',
  variant = 'text',
  className = '' 
}) => {
  const skeletonClasses = [`skeleton`, `skeleton--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div 
      className={skeletonClasses}
      style={{ width, height }}
    />
  );
};

Skeleton.propTypes = {
  width: PropTypes.string,
  height: PropTypes.string,
  variant: PropTypes.oneOf(['text', 'circular', 'rectangular']),
  className: PropTypes.string,
};

// Full Page Loading
export const FullPageLoading = ({ message = 'Loading...' }) => {
  return (
    <div className="full-page-loading">
      <div className="full-page-loading-content">
        <Spinner size="xl" variant="primary" />
        {message && <p className="full-page-loading-message">{message}</p>}
      </div>
    </div>
  );
};

FullPageLoading.propTypes = {
  message: PropTypes.string,
};

export default { Spinner, DotsLoading, ProgressBar, Skeleton, FullPageLoading };
