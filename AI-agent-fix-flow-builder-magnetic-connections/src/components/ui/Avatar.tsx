import React from 'react';
type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type AvatarVariant = 'circle' | 'square';
interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
  variant?: AvatarVariant;
  className?: string;
  bgColor?: string;
  textColor?: string;
}
export function Avatar({
  src,
  alt = '',
  initials,
  size = 'md',
  variant = 'circle',
  className = '',
  bgColor = 'bg-indigo-100',
  textColor = 'text-indigo-600'
}: AvatarProps) {
  const sizeStyles = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl'
  };
  const variantStyles = {
    circle: 'rounded-full',
    square: 'rounded-md'
  };
  const avatarClasses = [sizeStyles[size], variantStyles[variant], className].join(' ');
  if (src) {
    return <img src={src} alt={alt} className={`object-cover ${avatarClasses}`} />;
  }
  return <div className={`flex items-center justify-center font-medium ${bgColor} ${textColor} ${avatarClasses}`}>
      {initials}
    </div>;
}