"use client";
import React, { useState } from 'react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom';
}

export default function Tooltip({ text, children, position = 'top' }: TooltipProps) {
  const [show, setShow] = useState(false);

  return (
    <div 
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <div className={`absolute left-1/2 -translate-x-1/2 px-3 py-2 bg-[#0F172A] text-white text-[10px] font-semibold rounded-lg shadow-lg pointer-events-none whitespace-nowrap z-50 transition-opacity duration-150 ${
          position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
        }`}>
          <span dangerouslySetInnerHTML={{ __html: text }} />
          <div className={`absolute left-1/2 -translate-x-1/2 border-4 border-transparent ${
            position === 'top' ? 'top-full border-t-[#0F172A]' : 'bottom-full border-b-[#0F172A]'
          }`}></div>
        </div>
      )}
    </div>
  );
}
