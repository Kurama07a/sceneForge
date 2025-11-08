
import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-gray-900 border border-gray-800 rounded-lg ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
