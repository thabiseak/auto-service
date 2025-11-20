import React from 'react';
import PropTypes from 'prop-types';
import './Table.css';

/**
 * Premium Table Component
 * Variants: default, striped, bordered
 */
const Table = ({
  children,
  variant = 'default',
  hoverable = true,
  responsive = true,
  className = '',
  ...props
}) => {
  const tableClasses = [
    'table',
    `table--${variant}`,
    hoverable ? 'table--hoverable' : '',
    className,
  ].filter(Boolean).join(' ');

  const TableComponent = (
    <table className={tableClasses} {...props}>
      {children}
    </table>
  );

  return responsive ? (
    <div className="table-container">
      {TableComponent}
    </div>
  ) : TableComponent;
};

Table.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['default', 'striped', 'bordered']),
  hoverable: PropTypes.bool,
  responsive: PropTypes.bool,
  className: PropTypes.string,
};

export default Table;
