import React from 'react';
import { Heart } from 'lucide-react';

const DonationButton = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled = false,
  className = ''
}) => {
  const baseClass = 'inline-flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 active:scale-95',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:scale-95'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} ${variants[variant]} ${className}`}
    >
      <Heart className="w-4 h-4" />
      {children}
    </button>
  );
};

export default DonationButton;