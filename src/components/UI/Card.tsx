import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const Card: React.FC<CardProps> = ({ children, className = '', style }) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-lg border border-gray-100 ${className}`}
      style={{ backgroundColor: '#fff', ...style }}
    >
      {children}
    </div>
  );
};

export default Card;