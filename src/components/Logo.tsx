import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-24 h-24'
  };

  return (
    <div className={`relative ${className}`}>
      <img
        src="/images/bgl.jpeg"
        alt="Companhia do Hambúrguer"
        className={`${sizes[size]} object-cover rounded-full`}
      />
    </div>
  );
}