import PropTypes from 'prop-types';
import './Skeleton.css';

/**
 * Skeleton Loader Component
 * For loading states with shimmer animation
 */
const Skeleton = ({
  variant = 'text',
  width = '100%',
  height,
  count = 1,
  className = '',
  circle = false,
  style = {},
}) => {
  const getDefaultHeight = () => {
    switch (variant) {
      case 'title':
        return '32px';
      case 'text':
        return '16px';
      case 'avatar':
        return '48px';
      case 'button':
        return '40px';
      case 'card':
        return '200px';
      case 'rectangle':
        return '120px';
      default:
        return '16px';
    }
  };

  const skeletonHeight = height || getDefaultHeight();
  
  const skeletonStyle = {
    width,
    height: skeletonHeight,
    borderRadius: circle ? '50%' : undefined,
    ...style,
  };

  const skeletons = Array.from({ length: count }, (_, index) => (
    <div
      key={index}
      className={`skeleton skeleton--${variant} ${className}`}
      style={skeletonStyle}
    />
  ));

  return count > 1 ? (
    <div className="skeleton-group">
      {skeletons}
    </div>
  ) : (
    skeletons[0]
  );
};

Skeleton.propTypes = {
  variant: PropTypes.oneOf(['text', 'title', 'avatar', 'button', 'card', 'rectangle', 'custom']),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  count: PropTypes.number,
  className: PropTypes.string,
  circle: PropTypes.bool,
  style: PropTypes.object,
};

// Preset skeleton layouts
export const SkeletonCard = () => (
  <div className="skeleton-card">
    <Skeleton variant="rectangle" height="160px" />
    <div className="skeleton-card__content">
      <Skeleton variant="title" width="80%" />
      <Skeleton variant="text" count={2} />
      <Skeleton variant="button" width="120px" />
    </div>
  </div>
);

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="skeleton-table">
    {Array.from({ length: rows }, (_, index) => (
      <div key={index} className="skeleton-table__row">
        <Skeleton variant="text" width="20%" />
        <Skeleton variant="text" width="25%" />
        <Skeleton variant="text" width="15%" />
        <Skeleton variant="text" width="20%" />
        <Skeleton variant="text" width="20%" />
      </div>
    ))}
  </div>
);

SkeletonTable.propTypes = {
  rows: PropTypes.number,
};

export const SkeletonProfile = () => (
  <div className="skeleton-profile">
    <Skeleton variant="avatar" width="100px" height="100px" circle />
    <div className="skeleton-profile__info">
      <Skeleton variant="title" width="200px" />
      <Skeleton variant="text" width="150px" />
    </div>
  </div>
);

export const SkeletonDashboard = () => (
  <div className="skeleton-dashboard">
    <div className="skeleton-dashboard__stats">
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="skeleton-stat-card">
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="title" width="40%" />
        </div>
      ))}
    </div>
    <div className="skeleton-dashboard__content">
      <Skeleton variant="card" />
    </div>
  </div>
);

export default Skeleton;
