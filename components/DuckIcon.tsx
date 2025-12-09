import React from 'react';

interface DuckIconProps {
  color: string;
  className?: string;
  isMoving?: boolean;
}

export const DuckIcon: React.FC<DuckIconProps> = ({ color, className = "", isMoving = false }) => {
  return (
    <div className={`${className} ${isMoving ? 'animate-bounce' : ''}`} style={{ animationDuration: '0.8s' }}>
      <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Body */}
        <path d="M20 60C20 60 25 85 55 85C85 85 90 60 90 60C90 60 95 45 75 45C65 45 60 50 60 50L60 35C60 20 45 15 35 15C25 15 15 25 20 40C15 45 10 50 20 60Z" fill={color} stroke="#333" strokeWidth="2"/>
        {/* Wing */}
        <path d="M45 60C45 60 50 75 70 70C70 70 65 55 55 55C45 55 45 60 45 60Z" fill="#FFF" fillOpacity="0.3" stroke="#333" strokeWidth="1"/>
        {/* Beak */}
        <path d="M20 32C20 32 10 35 5 30C5 30 10 25 20 28Z" fill="#FF6347" stroke="#333" strokeWidth="1"/>
        {/* Eye */}
        <circle cx="35" cy="28" r="4" fill="white" stroke="#333" strokeWidth="1"/>
        <circle cx="36" cy="28" r="1.5" fill="black"/>
      </svg>
    </div>
  );
};