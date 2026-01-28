import React from 'react';
import { parseGoogleDriveUrl } from '../utils/formatters';

const TeaBagIcon = ({ color, name, imageUrl, size = 'md' }) => {
  const parsedImageUrl = parseGoogleDriveUrl(imageUrl);
  
  const sizes = {
    sm: { bag: 'w-12 h-16', text: 'text-xs max-w-[60px]', icon: 'text-xl' },
    md: { bag: 'w-16 h-20', text: 'text-xs max-w-[80px]', icon: 'text-2xl' },
    lg: { bag: 'w-20 h-24', text: 'text-sm max-w-[100px]', icon: 'text-3xl' },
  };
  
  const s = sizes[size] || sizes.md;
  
  return (
    <div className="flex flex-col items-center group cursor-pointer">
      <div className="relative transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-2">
        {/* Tea bag string */}
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-4 bg-amber-700"></div>
        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-3 h-2 bg-amber-600 rounded-sm"></div>
        
        {/* Tea bag */}
        <div 
          className={`${s.bag} rounded-lg shadow-lg flex items-center justify-center relative overflow-hidden`}
          style={{ backgroundColor: color || '#16a34a' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
          
          {parsedImageUrl ? (
            <img 
              src={parsedImageUrl} 
              alt={name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
          ) : null}
          
          <span 
            className={`${s.icon} ${parsedImageUrl ? 'hidden' : ''}`}
            style={{ display: parsedImageUrl ? 'none' : 'flex' }}
          >
            🍵
          </span>
        </div>
      </div>
      
      <p className={`mt-3 text-center text-stone-600 font-medium leading-tight ${s.text}`}>
        {name}
      </p>
    </div>
  );
};

export default TeaBagIcon;
