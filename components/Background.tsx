import React from 'react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Light beige gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FDFBF7] via-[#F5F5F4] to-[#E7E5E4]" />
      
      {/* Animated glowing orbs - adjusted for light background */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-indigo-200/40 rounded-full blur-[100px] animate-float-delayed" />
      <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-100/40 rounded-full blur-[80px]" />
      
      {/* Grid overlay with multiply blend mode for texture on light bg */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 brightness-100 contrast-100 mix-blend-multiply"></div>
    </div>
  );
};