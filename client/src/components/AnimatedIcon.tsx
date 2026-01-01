import React from 'react';

interface AnimatedIconProps {
  icon: React.ReactNode;
  animation?: 'bounce' | 'wobble' | 'pulse' | 'spin' | 'pop' | 'float';
  size?: 'small' | 'medium' | 'large';
  color?: string;
  className?: string;
}

const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  icon,
  animation = 'wobble',
  size = 'medium',
  color = 'bg-primary-100',
  className = ''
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
      case 'spin':
        return 'animate-spin-slow';
      case 'pop':
        return 'animate-pop';
      case 'float':
        return 'animate-float';
      default:
        return '';
    }
  };

  // Get size class
  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return 'p-1.5 rounded-lg';
      case 'large':
        return 'p-3 rounded-2xl';
      default:
        return 'p-2 rounded-xl';
    }
  };

  return (
    <div className={`${getAnimationClass()} ${color} ${getSizeClass()} ${className}`}>
      {icon}
    </div>
  );
};

export default AnimatedIcon;