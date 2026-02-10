import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { contactInfo } from '../data/mock';

export const WhatsAppFloat = () => {
  const [isHovered, setIsHovered] = useState(false);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'd like to learn more about your coaching services.");
    window.open(`https://wa.me/${contactInfo.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative flex items-center justify-center w-16 h-16 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full shadow-2xl hover:shadow-[0_10px_40px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-110"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle className="w-7 h-7" strokeWidth={2} />
        
        {/* Pulse animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping"></span>
        
        {/* Tooltip */}
        {isHovered && (
          <div className="absolute right-full mr-4 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg shadow-xl whitespace-nowrap animate-in fade-in slide-in-from-right-2 duration-200">
            Chat with us on WhatsApp
            <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900"></div>
          </div>
        )}
      </button>
    </div>
  );
};
