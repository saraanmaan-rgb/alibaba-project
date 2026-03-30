import React, { useState } from 'react';

export default function ImageGallery({ mainImage, images = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // The Figma screenshot shows exactly 6 thumbnails. 
  // If the API doesn't provide enough secondary images, we fall back to repeating the main image.
  const displayImages = images.length >= 6 
      ? images.slice(0, 6) 
      : Array(6).fill(mainImage || 'https://picsum.photos/400/400');

  return (
    <div className="w-full lg:w-[380px] shrink-0">
       <div className="border border-brand-border rounded mb-4 h-[380px] flex items-center justify-center p-4 bg-gray-50 overflow-hidden">
          <img 
            src={displayImages[activeIndex]} 
            alt="Product Main" 
            className="max-w-full max-h-full object-contain mix-blend-multiply transition-opacity duration-300"
          />
       </div>
       <div className="flex gap-2">
           {displayImages.map((img, i) => (
              <div 
                key={i} 
                onClick={() => setActiveIndex(i)}
                className={`w-14 h-14 border rounded p-1 cursor-pointer hover:border-brand-blue transition ${activeIndex === i ? 'border-brand-blue' : 'border-brand-border'}`}
              >
                 <img src={img} alt={`Thumbnail ${i+1}`} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
           ))}
       </div>
    </div>
  );
}
