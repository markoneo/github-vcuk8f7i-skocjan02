import React from 'react';
import { CloudSun, CloudRain, CloudSnow, CloudLightning, Cloud } from 'lucide-react';

interface AnimatedCloudProps {
  type?: 'sun' | 'rain' | 'snow' | 'lightning' | 'plain';
  size?: 'small' | 'medium' | 'large';
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  animation?: 'float' | 'bounce' | 'spin' | 'pulse' | 'none';
  color?: string;
}

const AnimatedCloud: React.FC<AnimatedCloudProps> = ({ 
  type = 'sun',
  size = 'medium',
  position = 'top-right',
  animation = 'float',
  color = 'text-accent-500'
}) => {
  // Get icon based on type
  const getIcon = () => {
    switch(type) {
      case 'rain':
        return <CloudRain size={getIconSize()} className={color} />;
      case 'snow':
        return <CloudSnow size={getIconSize()} className={color} />;
      case 'lightning':
        return <CloudLightning size={getIconSize()} className={color} />;
      case 'plain':
        return <Cloud size={getIconSize()} className={color} />;
      default:
        return <CloudSun size={getIconSize()} className={color} />;
    }
  };

  // Get dimensions based on size
  const getDimensions = () => {
    switch(size) {
      case 'small':
        return 'w-16 h-12';
      case 'large':
        return 'w-32 h-20';
      default:
        return 'w-24 h-16';
    }
  };

  // Get icon size based on cloud size
  const getIconSize = () => {
    switch(size) {
      case 'small':
        return 20;
      case 'large':
        return 40;
      default:
        return 28;
    }
  };

  // Get position classes
  const getPositionClasses = () => {
    switch(position) {
      case 'top-left':
        return 'top-5 left-5';
      case 'bottom-left':
        return 'bottom-5 left-5';
      case 'bottom-right':
        return 'bottom-5 right-5';
      default:
        return 'top-5 right-5';
    }
  };

  // Get animation classes
  const getAnimationClass = () => {
    switch(animation) {
      case 'bounce':
        return 'animate-bounce-slow';
      case 'spin':
        return 'animate-spin-slow';
      case 'pulse':
        return 'animate-pulse-slow';
      case 'none':
        return '';
      default:
        return 'animate-float';
    }
  };

  return (
    <div className={`absolute ${getPositionClasses()} ${getAnimationClass()}`}>
      <div className={`cloud-shape bg-white bg-opacity-90 ${getDimensions()} flex items-center justify-center border-4 border-black`}>
        {getIcon()}
      </div>
    </div>
  );
};

export default AnimatedCloud;