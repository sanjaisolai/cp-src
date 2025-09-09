import React, { ReactNode } from 'react';

interface IconWrapperProps {
  children: React.ReactElement;
  size?: string; // e.g., 'w-8 h-8'
}

const IconWrapper: React.FC<IconWrapperProps> = ({ children, size = 'w-10 h-10' }) => (
  <div className={`inline-flex items-center justify-center ${size} bg-gradient-to-br from-green-800 to-teal-600 rounded-2xl shadow`}>
    {React.cloneElement(children, { className: 'w-6 h-6 text-white' })}
  </div>
);

export default IconWrapper; 