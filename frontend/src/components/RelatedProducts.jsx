import React from 'react';

export default function RelatedProducts() {
  const items = [
    { id: 1, name: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: 'https://picsum.photos/seed/wallet/150/150' },
    { id: 2, name: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: 'https://picsum.photos/seed/watch/150/150' },
    { id: 3, name: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: 'https://picsum.photos/seed/headphones/150/150' },
    { id: 4, name: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: 'https://picsum.photos/seed/shorts/150/150' },
    { id: 5, name: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: 'https://picsum.photos/seed/kettle/150/150' },
    { id: 6, name: 'Xiaomi Redmi 8 Original', price: '$32.00-$40.00', img: 'https://picsum.photos/seed/folders/150/150' },
  ];

  return (
    <div className="bg-white border border-brand-border rounded shadow-sm p-4 mt-5">
       <h3 className="font-bold text-brand-dark mb-4">Related products</h3>
       <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          {items.map(item => (
             <div key={item.id} className="flex flex-col gap-2 group cursor-pointer hover:opacity-90 transition">
                <div className="bg-gray-50 border border-brand-border rounded h-[140px] flex items-center justify-center p-4">
                   <img 
                     src={item.img} 
                     alt={item.name}
                     className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition duration-300"
                   />
                </div>
                <div>
                   <div className="text-[14px] text-brand-dark leading-snug mb-1 truncate">{item.name}</div>
                   <div className="text-[14px] text-brand-lightgray font-medium">{item.price}</div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
}
