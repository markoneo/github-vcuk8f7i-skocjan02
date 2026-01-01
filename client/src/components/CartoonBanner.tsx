import React from 'react';

interface CartoonBannerProps {
  text: string;
  color?: string;
}

const CartoonBanner: React.FC<CartoonBannerProps> = ({ text, color = 'bg-primary-500' }) => {
  return (
    <div className={`relative overflow-hidden py-3 px-6 ${color} text-white font-bubble text-lg md:text-xl transform -rotate-2 my-4`}>
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-10 z-0"></div>
      <div className="relative z-10 flex justify-center">
        <div className="transform rotate-2">{text}</div>
      </div>
      <div className="absolute -right-4 -top-4 w-16 h-16 bg-accent-500 rounded-full transform rotate-12 opacity-70"></div>
      <div className="absolute -left-4 -bottom-4 w-12 h-12 bg-secondary-400 rounded-full transform -rotate-12 opacity-70"></div>
    </div>
  );
};

export default CartoonBanner;