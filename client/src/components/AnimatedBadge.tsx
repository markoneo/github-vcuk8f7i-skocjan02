import React from 'react';

interface AnimatedBadgeProps {
  text: string;
  color?: string;
  textColor?: string;
  animation?: 'bounce' | 'wobble' | 'pulse' | 'pop' | 'float';
  icon?: React.ReactNode;
}

const AnimatedBadge: React.FC<AnimatedBadgeProps> = ({
  text,
  color = 'bg-accent-500',
  textColor = 'text-black',
  animation = 'pulse',
  icon
}) => {
  // Get animation class
  const getAnimationClass = () => {
    switch (animation) {
      case 'bounce':
        return 'animate-bounce-slow';
      case 'wobble':
        return 'animate-wobble';
      case 'pulse':
        return 'animate-pulse-slow';
      case 'pop':
        return 'animate-pop';
      case 'float':
        return 'animate-float';
      default:
        return '';
    }
  };

  return (
    <div className={`${getAnimationClass()} inline-flex items-center ${color} ${textColor} px-3 py-1 rounded-bubble text-sm font-bubble border-2 border-black`}>
      {icon && <span className="mr-1.5">{icon}</span>}
      {text}
    </div>
  );
};

export default AnimatedBadge;