import React from 'react';

interface CartoonCardProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  color?: string;
}

const CartoonCard: React.FC<CartoonCardProps> = ({ 
  title, 
  children, 
  icon, 
  color = 'bg-white' 
}) => {
  return (
    <div className={`cartoon-border ${color} p-6`}>
      <div className="flex items-center mb-4">
        {icon && (
          <div className="mr-3 bg-accent-100 p-2 rounded-full">
            {icon}
          </div>
        )}
        <h3 className="font-bubble text-xl">{title}</h3>
      </div>
      <div>
        {children}
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent-300 rounded-full"></div>
      <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-primary-300 rounded-full"></div>
    </div>
  );
};

export default CartoonCard;