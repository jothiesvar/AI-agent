import React, { Component } from 'react';
interface HeadingProps {
  children: React.ReactNode;
  level: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
}
export function Heading({
  children,
  level = 1,
  className = ''
}: HeadingProps) {
  const baseStyles = 'font-bold text-gray-900';
  const sizeStyles = {
    1: 'text-3xl',
    2: 'text-2xl',
    3: 'text-xl',
    4: 'text-lg',
    5: 'text-base',
    6: 'text-sm'
  };
  const headingClasses = [baseStyles, sizeStyles[level], className].join(' ');
  const Component = `h${level}` as keyof JSX.IntrinsicElements;
  return <Component className={headingClasses}>{children}</Component>;
}
interface TextProps {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: 'default' | 'muted' | 'primary' | 'error' | 'success';
  className?: string;
}
export function Text({
  children,
  size = 'base',
  weight = 'normal',
  color = 'default',
  className = ''
}: TextProps) {
  const sizeStyles = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl'
  };
  const weightStyles = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold'
  };
  const colorStyles = {
    default: 'text-gray-900',
    muted: 'text-gray-500',
    primary: 'text-indigo-600',
    error: 'text-red-600',
    success: 'text-green-600'
  };
  const textClasses = [sizeStyles[size], weightStyles[weight], colorStyles[color], className].join(' ');
  return <p className={textClasses}>{children}</p>;
}