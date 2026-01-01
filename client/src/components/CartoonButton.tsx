import React from 'react';

interface CartoonButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  color?: string;
  className?: string;
}

const CartoonButton: React.FC<CartoonButtonProps> = ({ 
  children, 
  onClick, 
  type = 'button', 
  disabled = false,
  color = 'bg-primary-500',
  className = ''
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`cartoon-button ${color} py-3 px-6 text-white font-bold ${disabled ? 'opacity-70 cursor-not-allowed' : 'hover:brightness-105'} ${className}`}
    >
      {children}
    </button>
  );
};

export default CartoonButton;